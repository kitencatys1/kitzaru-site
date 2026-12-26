import * as T from 'three';
import { mergeGeometries } from './lib/BufferGeometryUtils.js';
import { findBeats } from './lib/beat.js?v=2';
import BEATS from './lib/beats.js';
import { STRUCT, structure, needsTilt } from './structures.js';
import { settings } from './settings.js';
/* the paid game adds more in pro.js (it is not on the website) */
const PRO = window.PSPRO ? await import('./pro.js') : null, APP = window.PSAPP || null;

const $ = id => document.getElementById(id);
const { sin, cos, PI, hypot, abs, min, max, floor, ceil, random, sign } = Math;
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => min(b, max(a, v));
const store = { get(k, d) { try { return JSON.parse(localStorage['papersky_' + k]) ?? d } catch { return d } }, set(k, v) { try { localStorage['papersky_' + k] = JSON.stringify(v) } catch { } } };
const OPT = settings(store, id => apply(id)), SET = OPT.S;

/* ---------- the song's beat grid. c = seconds since the loop point, u = beats ---------- */
let grid = { a: 0, len: 2, b: [0, .5, 1, 1.5] }, clk = 0, bp = 0;
const beatT = i => { const n = grid.b.length, l = floor(i / n), q = i - l * n, a = floor(q), t = grid.b[a]; return (q === a ? t : t + ((a + 1 < n ? grid.b[a + 1] : grid.len) - t) * (q - a)) + l * grid.len };
const beatPos = c => { const l = floor(c / grid.len), r = c - l * grid.len, b = grid.b; let a = 0, z = b.length - 1; while (a < z) { const m = (a + z + 1) >> 1; b[m] <= r ? a = m : z = m - 1 } const e = a + 1 < b.length ? b[a + 1] : grid.len; return l * b.length + a + (r - b[a]) / (e - b[a]) };
const snap = p => 1 - (1 - min(1, max(0, p) * 2.8)) ** 3;               // quick move, then hold until the next beat
const left = (u, stop) => { const n = max(0, stop - u), f = floor(n), fr = n - f; return fr > 0 ? f + 1 - snap(1 - fr) : f }; // steps still to go, one step per beat

/* ---------- scene ---------- */
const R = new T.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' });
let ratio = min(devicePixelRatio || 1, 2);
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(74, 1, 1, 1000);
const HORIZON = new T.Color('#b5e3ff');
scene.fog = new T.Fog(HORIZON, 170, 420);
scene.add(new T.HemisphereLight('#ffffff', '#b3c8f5', 2.35));
const sun = new T.DirectionalLight('#fff6e6', 1.8);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.002; sun.shadow.normalBias = .12;
Object.assign(sun.shadow.camera, { left: -46, right: 46, top: 46, bottom: -46, near: 1, far: 200 });
scene.add(sun, sun.target);
/* the sky you can fly in stands still: AX, AY = how far you can go, MIDX, MIDY = how far an obstacle may stand from the middle */
const AX = 10, AY = 8.6, MIDX = 2.5, MIDY = 2, FLY = 130;
const CAMZ = 13, CAMY = 2.4; let K = 0;
function resize() {
  const w = innerWidth, h = innerHeight;
  R.setPixelRatio(ratio); R.setSize(w, h, false);
  cam.aspect = w / h; cam.fov = (cam.aspect < 1 ? 74 : 60) + 12 * K; cam.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

/* cartoon sky: flat cut-out bands and a sun that turns with the beat */
const skyU = { spin: { value: 0 }, puls: { value: 0 } };
const sky = new T.Mesh(new T.SphereGeometry(900, 32, 24), new T.ShaderMaterial({
  side: T.BackSide, depthWrite: false, fog: false, uniforms: skyU,
  vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec3 p;uniform float spin,puls;
    vec3 k(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
    float st(float e,float x){float w=fwidth(x);return smoothstep(e-w,e+w,x);}
    void main(){vec3 d=normalize(p);float a=atan(d.x,-d.z),y=d.y;
    vec3 c=k(181.,227.,255.);
    c=mix(c,k(141.,208.,252.),st(.13+.018*sin(a*9.),y));c=mix(c,k(103.,186.,247.),st(.30+.022*sin(a*7.+1.),y));c=mix(c,k(73.,163.,240.),st(.50+.025*sin(a*6.+2.),y));
    c=mix(c,k(132.,203.,250.),st(.05+.012*sin(a*13.),-y));c=mix(c,k(92.,178.,243.),st(.20+.02*sin(a*9.+2.),-y));c=mix(c,k(64.,152.,230.),st(.42+.02*sin(a*7.),-y));
    vec2 q=vec2(a-.24,asin(y)-.36);float r=length(q),t=atan(q.y,q.x)+spin;
    if(d.z<0.){float g=puls*.006,o=(r-.094-g)/(.058+puls*.012),e=abs(fract(t*12./6.2831853)-.5)*2.,y=1.-st(.076+g,r);
      float tri=step(0.,o)*(1.-st(.74*(1.-o),e))*step(o,1.);c=mix(c,k(255.,199.,56.),max(y,tri));}
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`
}));
sky.renderOrder = -10; scene.add(sky);

/* ---------- clouds: photo cloud puffs, billboarded ---------- */
const CL = 34, PUFF = 9, CN = CL * PUFF;
const cg = new T.InstancedBufferGeometry(); { const q = new T.PlaneGeometry(1, 1); cg.index = q.index; cg.attributes.position = q.attributes.position; cg.attributes.uv = q.attributes.uv }
const cPos = new T.InstancedBufferAttribute(new Float32Array(CN * 3), 3), cDat = new T.InstancedBufferAttribute(new Float32Array(CN * 3), 3);
cg.setAttribute('ip', cPos); cg.setAttribute('id', cDat); cg.instanceCount = CN;
const cloudTex = new T.TextureLoader().load('lib/cloud.png');
const clouds = new T.Mesh(cg, new T.ShaderMaterial({
  transparent: true, depthWrite: false, uniforms: { t: { value: cloudTex }, h: { value: HORIZON } },
  vertexShader: `attribute vec3 ip,id;varying vec2 u;varying float s,f;void main(){u=uv;s=id.z;
    vec4 m=viewMatrix*vec4(ip,1.);float c=cos(id.y),n=sin(id.y);m.xy+=mat2(c,n,-n,c)*position.xy*id.x;f=smoothstep(380.,660.,-m.z);gl_Position=projectionMatrix*m;}`,
  fragmentShader: `uniform sampler2D t;uniform vec3 h;varying vec2 u;varying float s,f;void main(){vec4 x=texture2D(t,u);
    float a=clamp(x.a*1.5,0.,1.);if(a<.01)discard;vec3 c=mix(vec3(.50,.63,.88),vec3(1.),clamp(s+(u.y-.5)*.5,0.,1.));gl_FragColor=vec4(mix(c,h,f*.5),a*(1.-f*.6));
    #include <colorspace_fragment>
    }`
}));
clouds.frustumCulled = false; clouds.renderOrder = -5; scene.add(clouds);
const cloudS = [];
function putCloud(i, s) {
  cloudS[i] = s;
  let x, y; do { x = (random() - .5) * 420; y = -120 + random() * 210 } while (hypot(x - pl.x, y - pl.y) < 62);
  const w = 16 + random() * 26;
  for (let j = 0; j < PUFF; j++) {
    const k = i * PUFF + j, a = j / (PUFF - 1) * 2 - 1, up = (1 - a * a) * random();
    cPos.setXYZ(k, x + a * w, y + up * w * .5, -s + (random() - .5) * w * .4);
    cDat.setXYZ(k, w * (1.05 - abs(a) * .4) * (.9 + random() * .5), random() * 6.28, .45 + up * .7);
  }
  cPos.needsUpdate = cDat.needsUpdate = true;
}

/* ---------- notebook paper that gets scribbled in with marker ---------- */
const COLS = ['#5ccb8f', '#ffc02e', '#9a63ea', '#ff7fbd', '#52c9e8'], TILT_L = '#19b8a6', TILT_R = '#ff8a2b';
/* paper that gets between the camera and the plane opens up */
const seeU = { value: new T.Vector3() }, SEE = `vec3 sa=seeP-cameraPosition,sb=vSee-cameraPosition;float sk=dot(sa,sb)/dot(sa,sa);if(sk<.93){float sr=2.6+(1.-max(sk,0.))*8.,sd=length(sb-sa*sk);if(sd<sr-.35*abs(sin(vSee.x*2.1+vSee.y*1.3))-.25*abs(sin(vSee.y*3.7-vSee.x*2.9+vSee.z)))discard;}`;
const see = s => { s.uniforms.seeP = seeU; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSee;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSee=(modelMatrix*vec4(position,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSee;uniform vec3 seeP;').replace('#include <color_fragment>', '#include <color_fragment>\n' + SEE) };
function paperMat(paint, col, margin = -99, tone = 1) {
  const m = new T.MeshLambertMaterial({ flatShading: true, side: T.DoubleSide });
  m.onBeforeCompile = s => {
    s.uniforms.uHit = paint.hit; s.uniforms.uR = paint.r; s.uniforms.uC = { value: new T.Color(col) }; s.uniforms.uM = { value: margin }; s.uniforms.uT = { value: tone };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP,vO,vW;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;vO=normal;vW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vP,vO,vW;uniform vec3 uHit,uC;uniform float uR,uM,uT;
float hs(float n){return fract(sin(n*127.1)*43758.5);}`)
      .replace('#include <color_fragment>', `
float q=abs(vO.y)>.72?vP.x:vP.y,fw=fwidth(q);
float ln=(1.-smoothstep(.06,.08+fw*1.3,abs(fract(q/1.7+.5)-.5)*1.7))*(1.-smoothstep(.3,1.1,fw));
float mx=abs(vP.x-uM),mw=fwidth(vP.x),mg=abs(vO.z)>.6?max(1.-smoothstep(.07,.09+mw*1.3,mx),1.-smoothstep(.07,.09+mw*1.3,abs(mx-.42))):0.;
vec3 pap=mix(vec3(.955,.95,.92)*vec3(uT,uT,mix(1.,uT,.55)),vec3(.24,.45,.86),ln*.8);pap=mix(pap,vec3(.93,.13,.22),mg*.85);
vec2 w=vW.xy-uHit.xy;float al=w.y*.8-w.x*.6,ac=(w.x*.8+w.y*.6+(vW.z-uHit.z)*.35)/1.35+.16*sin(al*.8);
float id=floor(ac),fr=fract(ac),t=(mod(id,2.)<1.?al:-al)/40.+.5+.012*sin(ac*21.);
float pa=step(t,uR*1.6-hs(id)*.55)*step(.5,uR*999.);
pa*=smoothstep(0.,.05,fr-.05*hs(id+.5+floor(al*.35)));
vec3 ink=uC*(.93+.12*hs(id+3.)-.08*smoothstep(.72,.95,fr));
diffuseColor.rgb=mix(pap,mix(ink,ink*vec3(.62,.66,.86),ln*.55),pa);`);
  };
  const own = m.onBeforeCompile; m.onBeforeCompile = s => { see(s); own(s); }; m.customProgramCacheKey = () => 'paper4';
  return m;
}
const flatMat = c => { const m = new T.MeshLambertMaterial({ color: c, flatShading: true, side: T.DoubleSide, emissive: c, emissiveIntensity: .22 }); m.onBeforeCompile = see; m.customProgramCacheKey = () => 'flat2'; return m };
const dark = flatMat('#3a3f5c'), EDGE = { '-1': flatMat(TILT_L), 1: flatMat(TILT_R), v: flatMat('#ffd84a'), 0: flatMat('#ffffff') };

const FIN = ['#fbfbf7', '#2b3150', '#f4f4ef', '#ffc93c'].map(flatMat);

/* ---------- geometry helpers ---------- */
const flat = g => { const n = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(n.attributes)) if (k !== 'position' && k !== 'normal') n.deleteAttribute(k); return n };
const extr = (sh, D, bev = .1) => flat(new T.ExtrudeGeometry(sh, { depth: D - bev * 2, bevelEnabled: true, bevelSize: bev, bevelThickness: bev, bevelOffset: -bev, bevelSegments: 1, curveSegments: 14 }).translate(0, 0, -D + bev));
const pts = a => a.map(p => new T.Vector2(p[0], p[1])), shape = a => new T.Shape(pts(a));
const rect = (w, h, x = 0, y = 0) => [[x - w, y - h], [x + w, y - h], [x + w, y + h], [x - w, y + h]];
const box = (w, h, D, x = 0, y = 0, z = 0) => flat(new T.BoxGeometry(w, h, D).translate(x, y, z - D / 2));
const turn = (p, a) => p.map(([x, y]) => [x * cos(a) - y * sin(a), x * sin(a) + y * cos(a)]);
const inside = (p, x, y) => { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; return r };
const grow = (p, q) => { const n = p.length; let A = 0; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; A += a[0] * b[1] - b[0] * a[1] } const s = sign(A); return p.map((v, i) => { const a = p[(i + n - 1) % n], b = p[(i + 1) % n], l1 = hypot(v[0] - a[0], v[1] - a[1]) || 1, l2 = hypot(b[0] - v[0], b[1] - v[1]) || 1, nx = (v[1] - a[1]) / l1 + (b[1] - v[1]) / l2, ny = -(v[0] - a[0]) / l1 - (b[0] - v[0]) / l2, l = hypot(nx, ny) || 1; return [v[0] + nx / l * q * s, v[1] + ny / l * q * s] }) };
const W = 14, H = 12.5, WING = 1.75, TILT = 58 * PI / 180;
/* a notebook page with a hole and a coloured rim around the hole */
function page(m, hole, rim, D = .8, edge = true) {
  const s = shape(rect(W, H)); s.holes.push(new T.Path(pts(hole))); for (const y of [-8, 0, 8]) s.holes.push(new T.Path(pts(Array.from({ length: 12 }, (_, i) => [-W + 1.1 + cos(i / 6 * PI) * .42, y + sin(i / 6 * PI) * .42]))));
  if (!edge) return [[flat(new T.ExtrudeGeometry(s, { depth: D, bevelEnabled: false }).translate(0, 0, -D))]];
  const r = shape(grow(hole, .55)); r.holes.push(new T.Path(pts(hole)));
  return [[extr(s, D)], null, null, [extr(r, D + .7).translate(0, 0, .35)]];
}

/* ---------- obstacles: every one is a gate that is reached exactly on a beat ----------
   u = beats until (-) / after (+) the plane gets here. o = the opening, tilt = 0, 'v' (either side), -1 left, 1 right. */
class Gate {
  constructor(type, b, s, x, y, k, rng, extra = {}) {
    Object.assign(this, { type, b, s, k, rng, len: 1, o: [0, 0], tilt: 0, movers: [], parts: [[], [], [], []], hit: () => false }, extra);
    this.paint = { hit: { value: new T.Vector3() }, r: { value: 0 } };
    const c = floor(rng() * 5); this.cols = [COLS[c], COLS[(c + 1 + floor(rng() * 4)) % 5]];
    this.mats = [paperMat(this.paint, this.cols[0], -W + 2.6), paperMat(this.paint, this.cols[1], -99, .8)];
    this.g = new T.Group(); this.root = new T.Group(); this.g.add(this.root);
    TYPES[type](this, k, rng); this.mats[3] = this.tilt || this.edge ? EDGE[this.tilt || this.edge] : this.mats[1];
    this.x = clamp(x - this.o[0], -MIDX, MIDX); this.y = clamp(y - this.o[1], -MIDY, MIDY); this.g.position.set(this.x, this.y, -s); this.paint.hit.value.set(this.x, this.y, -s);
    this.add(this.parts, this.root); this.late.forEach(f => f()); this.passed = false; scene.add(this.g);
  }
  late = []; sheets = 0;
  /* every sheet is a hair smaller than the one before it, so two of them never lie in exactly the same plane (that flickers) */
  thin(g) { const q = .26 * (this.sheets++ * .618034 % 1); g.computeBoundingBox(); const b = g.boundingBox, c = b.getCenter(new T.Vector3()), z = b.getSize(new T.Vector3()), f = v => v > .3 ? 1 - 2 * q / max(v, 8 * q) : 1; return g.translate(-c.x, -c.y, -c.z).scale(f(z.x), f(z.y), f(z.z)).translate(c.x, c.y, c.z) }
  add(p, to) { p.forEach((l, i) => { if (!l || !l.length) return; l.forEach(g => this.thin(g)); const me = new T.Mesh(l.length > 1 ? mergeGeometries(l) : l[0], i === 2 ? dark : this.mats[i]); me.castShadow = me.receiveShadow = true; to.add(me) }) }
  mover(p, fn, parent = this.root) { const g = new T.Group(); parent.add(g); this.late.push(() => this.add(p, g)); this.movers.push(u => fn(g, u)); return g }
  update(u) { if (this.lazy) { const f = this.lazy; this.lazy = null; f() } const a = 1 - left(u, -8) * .5; this.g.visible = a > .02; if (!this.g.visible) return; const puls = u < -1 && SET.puls ? .035 * (1 - snap(u - floor(u))) : 0; this.root.scale.setScalar(max(.01, a) * (1 + puls)); for (const f of this.movers) f(u) }
  free() { scene.remove(this.g); this.g.traverse(o => o.geometry && o.geometry.dispose()); this.mats[0].dispose(); this.mats[1].dispose() }
}
const inPage = (d, D = .8) => d > 0 && d < D;
const slitHit = (a, w, L) => (x, y) => abs(-x * sin(a) + y * cos(a)) > w || abs(x * cos(a) + y * sin(a)) > L;
/* the shapes are cut out clean: smooth outlines, no rim */
const arc = (n, f) => Array.from({ length: n }, (_, i) => f(i / n)), CUTS = {
  heart: arc(96, q => { const t = q * 2 * PI; return [1.3 * sin(t) ** 3, (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)) / 12.6 + .17] }),
  star: arc(10, q => { const i = Math.round(q * 10), l = i % 2 ? .7 : 1.4, a = PI / 2 + i * PI / 5; return [cos(a) * l, sin(a) * l - .08] }),
  cloud: arc(120, q => { const a = q * 2 * PI; let l = 0; for (const [x, y, r] of [[0, .22, .78], [-.82, -.08, .6], [.84, -.12, .56], [0, -.2, .62]]) { const b = x * cos(a) + y * sin(a), d = b * b - x * x - y * y + r * r; if (d > 0) l = max(l, b + Math.sqrt(d)) } return [cos(a) * l * 1.06, max(-.66, sin(a) * l * 1.06)] }),
  house: [[-.95, -.95], [.95, -.95], [.95, .12], [1.35, .12], [0, 1.25], [-1.35, .12], [-.95, .12]],
  fish: [...arc(60, q => { const a = -2.72 + q * 5.44; return [.32 + 1.18 * cos(a), .84 * sin(a)] }), [-1.55, .82], [-1.32, 0], [-1.55, -.82]]
};
const TYPES = {
  /* a page with a shape cut out */
  cut(m, k, r) {
    const n = Object.keys(CUTS), p = CUTS[m.shape || n[floor(r() * n.length)]].map(([x, y]) => [x * lerp(5, 3.5, k), y * lerp(5, 3.5, k)]), ox = (r() - .5) * 8, oy = (r() - .5) * 6, q = p.map(([x, y]) => [x + ox, y + oy]);
    m.o = [ox, oy]; m.mover(page(m, q, 0, .8, false), (g, u) => { g.rotation.x = left(u, -2) * .5 }); m.hit = (x, y, d) => inPage(d) && !inside(q, x, y);
  },
  /* a page with a cut: tilt to fit. The page turns one step on every beat until the cut is in place */
  slit(m, k, r) {
    const t = m.want ?? ['v', 1, -1][floor(r() * 3)], a = t === 'v' ? PI / 2 : -t * TILT, w = t === 'v' ? lerp(1.62, 1.45, k) : lerp(1.32, 1.16, k), L = 7.4, ox = (r() - .5) * 7, oy = (r() - .5) * 3, d0 = r() < .5 ? -1 : 1;
    m.tilt = t; m.o = [ox, oy]; m.axis = a; m.mover(page(m, turn(rect(L, w), a).map(([x, y]) => [x + ox, y + oy])), (g, u) => { g.rotation.z = d0 * left(u, k > .55 ? -1 : -2) * PI / 6 }); const h = slitHit(a, w, L); m.hit = (x, y, d) => inPage(d) && h(x - ox, y - oy);
  },
  /* equalizer: paper bars jump on every beat and stop with one low spot */
  bars(m, k, r) {
    const n = 9, w = 3.3, G = lerp(3.7, 2.6, k), t = 1 + floor(r() * 7), cy = (r() - .5) * 8, c = [], seed = r() * 99, hs = (i, b) => { const v = sin(i * 12.98 + b * 78.2 + seed) * 43758.5; return v - floor(v) };
    for (let i = 0; i < n; i++) c.push(abs(i - t) <= 1 ? [cy, G] : [cy + (hs(i, 1) - .5) * 9, .25]);
    m.o = [(t - 4) * w, cy]; m.len = 2.4;
    for (let i = 0; i < n; i++) for (const q of [1, -1]) m.mover((i + (q > 0)) % 2 ? [[box(w - .14, 26, 2.4, 0, q * 13)], null, null, [box(w - .1, .5, 2.5, 0, q * .25, .05)]] : [null, [box(w - .14, 26, 2.4, 0, q * 13)], null, [box(w - .1, .5, 2.5, 0, q * .25, .05)]], (g, u) => { const z = max(0, -1 - u), b = ceil(z), f = snap(b - z), A = j => j <= 0 ? [c[i][0], c[i][1]] : [(hs(i, j + 3) - .5) * 13, .25 + hs(i + 5, j) * 3], a = A(b), e = A(b - 1); g.position.set((i - 4) * w, lerp(a[0], e[0], b ? f : 1) + q * lerp(a[1], e[1], b ? f : 1), 0) });
    m.hit = (x, y, d) => { if (d < 0 || d > 2.4) return false; const i = Math.round(x / w) + 4; return !c[i] || abs(y - c[i][0]) > c[i][1] };
  },
  /* noughts and crosses: squares get filled on the beat, one stays free */
  ttt(m, k, r) {
    const C = lerp(7.6, 7, k), T3 = floor(r() * 9), cell = i => [(i % 3 - 1) * C, (floor(i / 3) - 1) * C], ord = [...Array(9).keys()].filter(i => i !== T3).sort(() => r() - .5), bar = [], h = C / 2;
    m.o = cell(T3); for (const q of [-1.5, -.5, .5, 1.5]) bar.push(box(.7, C * 3 + .7, 1.2, q * C, 0, .2), box(C * 3 + .7, .7, 1.2, 0, q * C, .2)); m.parts[2].push(...bar);
    ord.forEach((i, j) => {
      const [x, y] = cell(i), X = j % 2, mk = X ? [box(5, .9, .4).rotateZ(PI / 4).translate(0, 0, .35), box(5, .9, .4).rotateZ(-PI / 4).translate(0, 0, .35)] : (() => { const s = shape(Array.from({ length: 22 }, (_, a) => [cos(a / 11 * PI) * 2.3, sin(a / 11 * PI) * 2.3])); s.holes.push(new T.Path(pts(Array.from({ length: 22 }, (_, a) => [cos(a / 11 * PI) * 1.45, sin(a / 11 * PI) * 1.45])))); return [extr(s, .4).translate(0, 0, .35)] })();
      const on = -5 + floor(j / 2) * 1; m.mover([[box(C - .7, C - .7, .5)], null, mk], (g, u) => { const a = u < on ? 0 : snap(u - on); g.visible = a > .01; g.position.set(x, y, 0); g.rotation.y = (1 - a) * PI / 2; g.scale.setScalar(max(.01, a)) });
    });
    m.hit = (x, y, d) => inPage(d, 1.2) && (abs(x - m.o[0]) > h - .35 || abs(y - m.o[1]) > h - .35) && abs(x) < 1.5 * C + .35 && abs(y) < 1.5 * C + .35;
  },
  /* notebook covers that slam shut and open again on the beat */
  book(m, k, r) {
    const w = lerp(5.4, 3.5, k), h = lerp(6.4, 4, k), ox = (r() - .5) * 6, oy = (r() - .5) * 4; m.o = [ox, oy]; m.len = w; m.parts = page(m, rect(w, h, ox, oy));
    for (const q of [-1, 1]) m.mover([null, [box(w, 2 * h, .5, -q * w / 2, 0)], [box(w * .62, 2.6, .2, -q * w / 2, 2.4, .2), ...[-5, -3, -1, 1, 3, 5].map(y => box(1, .35, .9, -q * .3, y, .3))]], (g, u) => { g.position.set(ox + q * w, oy, -.4); const b = floor(u), f = snap(u - b), op = b >= -1 ? (b > -1 ? 1 : f) : (b % 2 ? f : 1 - f); g.rotation.y = -q * op * 1.52 });
    m.hit = (x, y, d) => d > 0 && d < w && (d < .8 ? abs(x - ox) > w - .2 || abs(y - oy) > h : abs(abs(x - ox) - w) < .5 && abs(y - oy) < h);
  },
  /* fortune teller: snaps between a flat and an upright mouth, upright needs a tilt */
  fort(m, k, r) {
    const V = r() < .55, f = V ? 1.62 : 2.5, lead = k < .7 ? -2 : -1, amt = u => { const n = max(0, lead - u), b = ceil(n), e = b ? snap(b - n) : 1, S = j => (j % 2 ? !V : V) ? 1 : 0; return lerp(S(b), S(max(0, b - 1)), e) };
    m.tilt = V ? 'v' : 0; m.o = [0, 0]; m.axis = V ? PI / 2 : 0; m.len = 1;
    [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([a, b], i) => {
      const B = 15, p = [[0, 0, 0], [B, 0, 0], [B, B, 0], [0, B, 0]].map(v => [v[0] * a, v[1] * b, 0]), t = [B * .34 * a, B * .34 * b, 5.5], F = [], E = []; for (let j = 0; j < 4; j++) (j % 2 ? F : E).push(...p[j], ...p[(j + 1) % 4], ...t);
      const G = q => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(q, 3)); g.computeVertexNormals(); return g };
      m.mover([[G(F)], [G(E)], null, [box(15, .5, 1, a * 7.5, b * .25, .3), box(.5, 15, 1, a * .25, b * 7.5, .3)]], (g, u) => { const v = amt(u); g.position.set(a * f * v, b * (V ? 2.5 : f) * (1 - v), 0) });
    });
    m.hit = (x, y, d) => inPage(d, 1) && (V ? abs(x) > f : abs(y) > f);
  },
  /* a row of standing notebooks that all topple on the beat */
  domino(m, k, r) {
    const t = m.want ?? (r() < .5 ? 1 : -1), a = -t * TILT, th = lerp(5, 5.2, k), P = (th + 2.72) / sin(TILT), lead = k < .5 ? -2 : -1; m.tilt = t; m.o = [P / 2, 0]; m.axis = a; m.len = 1.4;
    for (let i = -2; i <= 3; i++) m.mover([i % 2 ? [box(34, th, 1.2)] : null, i % 2 ? null : [box(34, th, 1.2)], null, [box(34, .35, 1.4, 0, th / 2, .1), box(34, .35, 1.4, 0, -th / 2, .1)]], (g, u) => { const f = u < lead ? 0 : snap((u - lead) * 1), w = u < lead ? -t * .07 * (1 - snap(u - floor(u))) : 0; g.position.set(i * P, 0, 0); g.rotation.z = lerp(PI / 2 * -t, a, f) + w });
    m.hit = (x, y, d) => { if (!inPage(d, 1.4)) return false; const q = x * sin(a) - y * cos(a), s = P * abs(sin(a)), z = (q * sign(sin(a))) / s; return abs(z - Math.round(z)) * s < th / 2 };
  },
  /* scissors: closed between beats, wide open on the beat */
  snip(m, k, r) {
    const sd = r() < .5 ? -1 : 1, px = sd * 9, L = 24, mx = lerp(.5, .42, k), th = u => .04 + mx * abs(cos(PI * u)) ** 1.5; m.o = [-sd * 7, 0]; m.len = 1.2;
    for (const q of [1, -1]) { const R2 = Array.from({ length: 20 }, (_, i) => [cos(i / 10 * PI), sin(i / 10 * PI)]), ring = shape(R2.map(([x, y]) => [-7.5 + x * 4.4, -q * 3.6 + y * 3.4])); ring.holes.push(new T.Path(pts(R2.map(([x, y]) => [-7.5 + x * 2.9, -q * 3.6 + y * 1.9]))));
      m.mover([[extr(shape(q > 0 ? [[-1, -.2], [L, -.1], [L - 2, .9], [4, 2], [-1, 1.2]] : [[-1, .2], [-1, -1.2], [4, -2], [L - 2, -.9], [L, .1]]), .8).translate(0, 0, q * .3)], [extr(ring, 1.2), extr(shape([[-4, -q * 3], [-1, -1.1], [1.5, -1.1], [1.5, 1.1], [-1, 1.1], [-5, -q * 1.4]]), .9).translate(0, 0, q * .2)], [flat(new T.CylinderGeometry(.8, .8, 2.4, 12).rotateX(PI / 2))]], (g, u) => { g.position.set(px, 0, 0); g.rotation.set(0, sd > 0 ? PI : 0, q * th(u)) }) }
    m.hit = (x, y, d, u) => { if (!inPage(d, 1.2)) return false; const X = -sd * (x - px), T2 = th(u); for (const q of [1, -1]) { const lx = X * cos(T2) + y * q * sin(T2), ly = -X * sin(T2) + y * q * cos(T2); if (lx > -1 && lx < L && ly > -.2 && ly < 1.7) return true } return X < 1 && abs(y) < 7 || abs(y) > 11.2 };
  },
  /* half a page flips into your way, from the side you come from */
  flap(m, k, r) {
    const [mx, my] = m.mv || [1, 0], a = abs(mx) > abs(my) ? (mx > 0 ? PI : 0) : (my > 0 ? -PI / 2 : PI / 2), E = lerp(-.4, -1.6, k), F = abs(sin(a)) > .5 ? 3.6 : 4.2; m.o = [-cos(a) * F, -sin(a) * F]; m.edge = 0;
    const o = new T.Group(); o.rotation.z = a; m.root.add(o); const L = W - E;
    m.mover([[box(L, 2 * W, .7, -L / 2, 0)], null, null, [box(.5, 2 * W, .95, -L + .25, 0, .1)]], (g, u) => { g.position.x = W; g.rotation.y = -1.5 * clamp(left(u, -1) * .5, 0, 1) }, o);
    m.hit = (x, y, d) => inPage(d, .8) && x * cos(a) + y * sin(a) > E;
  },
  /* a storm of crumpled paper, rows slide on the beat */
  balls(m, k, r) {
    const S = 5.2, B = 2.15, rows = [], hole = lerp(5.2, 4.3, k); m.len = 3; m.o = [0, 0];
    const one = (x, y) => { const g = new T.IcosahedronGeometry(B, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i), q = 1 + .16 * sin(X * 3.1 + x) * sin(Y * 2.7 + y * 2) + .1 * sin(Z * 5 + X * 2); p.setXYZ(i, X * q, Y * q, Z * q) } return flat(g.translate(x, y, -1.5)) };
    for (let j = -2; j <= 2; j++) { const b = [], G = [[], []], y = j * S * .92; for (let i = -4; i <= 4; i++) { const x = (i + (j % 2 ? .5 : 0)) * S + (r() - .5), Y = y + (r() - .5); if (hypot(x, Y) < hole) continue; b.push([x, Y]); G[abs(i + j) % 2].push(one(x, Y)) } rows.push(...b); m.mover(G, (g, u) => { g.position.x = (j % 2 ? 1 : -1) * left(u, -1) * S }) }
    m.hit = (x, y, d) => d > -.5 && d < 3.4 && rows.some(p => hypot(x - p[0], y - p[1]) < 1.95);
  },
  /* the finish: two poles with a chequered banner between them (the only thing here that is not paper) */
  finish(m) {
    const n = 14, w = 24 / n, B = [[], []], G = g => flat(g), y0 = 6.6; for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) B[i + j & 1].push(box(w, w, .5, -12 + (i + .5) * w, y0 + (j + .5) * w, .25));
    const P = [], K = []; for (const q of [-1, 1]) { P.push(G(new T.CylinderGeometry(.5, .5, 60, 14).translate(q * 12.5, y0 + 3 * w + 1.2 - 30, 0))); K.push(G(new T.SphereGeometry(1, 16, 12).translate(q * 12.5, y0 + 3 * w + 1.7, 0))) }
    [[B[0], FIN[0]], [B[1], FIN[1]], [P, FIN[2]], [K, FIN[3]]].forEach(([l, mat]) => { const me = new T.Mesh(mergeGeometries(l), mat); me.castShadow = true; m.root.add(me) });
  }
};
for (const [n] of STRUCT) TYPES[n] = (m, k, r) => structure(m, n, k, r, { left, TILT, goal: m.goal, trip: x => beatPos(beatT(m.b) + x / m.v) - m.b });
const FAST = new Set(STRUCT.filter(d => d[2]).map(d => d[0]));
const ORDER = [['cut', 1], ['slit', 1], ['bars', 1], ['ttt', 2], ['flap', 2], ['book', 3], ['balls', 3], ['domino', 4], ['run', 4], ['fort', 5], ['snip', 6], ...STRUCT];
const HARD = ['flap', 'run', 'balls', 'domino', 'fort', ...FAST];
/* ---------- plane ---------- */
const pl = { x: 0, y: 0, s: 0, tx: 0, ty: 0, vx: 0, vy: 0, roll: 0 };
const plane = new T.Group(), planeMat = new T.MeshLambertMaterial({ side: T.DoubleSide, flatShading: true, emissive: '#8b90a0', emissiveIntensity: .5 }), planeInk = new T.MeshBasicMaterial({ color: '#8b93a8' });
{
  const N = [0, .02, -1.45], A = [-1.1, .16, .8], B = [1.1, .16, .8], a = [-.14, .1, .85], b = [.14, .1, .85], K = [0, -.42, .8];
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([N, A, a, N, b, B, N, a, K, N, K, b].flat(), 3)); { const p = g.attributes.position, uv = []; for (let i = 0; i < p.count; i++) uv.push((p.getX(i) / 1.1 + 1) / 2, 1 - (p.getZ(i) + 1.45) / 2.3); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)) } g.computeVertexNormals();
  const me = new T.Mesh(g, planeMat); me.castShadow = true; plane.add(me);
  const ink = planeInk, up = new T.Vector3(0, 1, 0);
  for (const [p, q] of [[N, A], [N, B], [A, a], [B, b], [N, K], [a, K], [b, K], [N, a], [N, b]]) { const u = new T.Vector3(...p), v = new T.Vector3(...q), d = v.clone().sub(u), l = new T.Mesh(new T.CylinderGeometry(.02, .02, d.length(), 4), ink); l.position.copy(u).addScaledVector(d, .5); l.quaternion.setFromUnitVectors(up, d.normalize()); plane.add(l) }
}
plane.scale.setScalar(1.6); scene.add(plane);
const TR = 26, trailCol = new T.Color('#fff2c0'), trailTo = trailCol.clone(), look = { trail: null }, trails = [-1, 1].map(sd => {
  const g = new T.BufferGeometry(), ix = []; for (let i = 0; i < TR - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  g.setIndex(ix); g.setAttribute('position', new T.BufferAttribute(new Float32Array(TR * 6), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(TR * 8), 4));
  const me = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, side: T.DoubleSide, depthWrite: false, fog: false })); me.frustumCulled = false; scene.add(me);
  return { sd, g, me, pts: [] };
});
const tv = new T.Vector3();
function trail() {
  for (const tr of trails) {
    tv.set(tr.sd * 1.08, .16, .78).applyMatrix4(plane.matrixWorld); tr.pts.unshift([tv.x, tv.y, tv.z]); if (tr.pts.length > TR) tr.pts.pop();
    const P = tr.g.attributes.position, C = tr.g.attributes.color;
    for (let i = 0; i < TR; i++) { const p = tr.pts[min(i, tr.pts.length - 1)], w = .07 + i * .012, a = .62 * (1 - i / TR); P.setXYZ(i * 2, p[0] - w, p[1], p[2]); P.setXYZ(i * 2 + 1, p[0] + w, p[1], p[2]); C.setXYZW(i * 2, trailCol.r, trailCol.g, trailCol.b, a); C.setXYZW(i * 2 + 1, trailCol.r, trailCol.g, trailCol.b, a) }
    P.needsUpdate = C.needsUpdate = true;
  }
}

/* ---------- wind streaks, paper scraps ---------- */
const SN = 54, streak = new T.InstancedMesh(new T.BoxGeometry(.045, .045, 7), new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .5, fog: false, depthWrite: false }), SN), sp = [], M4 = new T.Matrix4();
streak.frustumCulled = false; scene.add(streak);
for (let i = 0; i < SN; i++) { const a = random() * 6.28, q = 6 + random() * 26; sp.push([cos(a) * q, sin(a) * q, random() * 130]) }
const BN = 90, bits = new T.InstancedMesh(new T.PlaneGeometry(.55, .4), new T.MeshLambertMaterial({ side: T.DoubleSide, emissive: '#777', emissiveIntensity: .5 }), BN), bp_ = [], Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), S1 = new T.Vector3();
bits.frustumCulled = false; scene.add(bits); for (let i = 0; i < BN; i++) { bp_.push({ l: 0 }); bits.setMatrixAt(i, M4.makeScale(0, 0, 0)); bits.setColorAt(i, new T.Color('#fff')) }
function burst(n, color, fwd) {
  let c = 0; for (let i = 0; i < BN && c < n; i++) { const b = bp_[i]; if (b.l > 0) continue; c++; const a = random() * 6.28, q = 4 + random() * 13; Object.assign(b, { l: 1 + random() * .7, x: pl.x, y: pl.y, z: -pl.s - (fwd ? 9 : 0), vx: cos(a) * q, vy: sin(a) * q, vz: -fwd * (.7 + random() * .25) + random() * 5, r: random() * 9 }); bits.setColorAt(i, new T.Color(color ? COLS[floor(random() * 6)] : '#ffffff')) }
  bits.instanceColor.needsUpdate = true;
}


/* ---------- sound ---------- */
let AC = null, buf = {}, windG = null, musG = null;
const SFX = ['check', 'tap', 'page', 'thud', 'crash', 'wind'];
function wake() {
  if (AC) { AC.state !== 'running' && AC.resume(); return }
  AC = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); musG = AC.createGain(); musG.gain.value = .62 * SET.music; musG.connect(AC.destination); AC.resume();
  for (const n of SFX) fetch('sfx/' + n + '.mp3').then(r => r.arrayBuffer()).then(b => AC.decodeAudioData(b, a => { buf[n] = a; if (n === 'wind') { const w = AC.createBufferSource(); w.buffer = a; w.loop = true; windG = AC.createGain(); windG.gain.value = 0; w.connect(windG).connect(AC.destination); w.start() } }));
}
function snd(n, v = 1) { v *= SET.fx; if (!v || !AC || !buf[n]) return; const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = buf[n]; g.gain.value = v; s.connect(g).connect(AC.destination); s.start() }

/* id, name, by, how hard (k), which obstacles (L), longest time, name of the difficulty */
const DIFF = [['Easy', .1, 2, 65], ['Medium', .5, 4, 80], ['Hard', .8, 6, 90], ['Insane', 1, 7, 100]], HC = ['#43b077', '#e59a00', '#e4588f', '#8a4fe0'];
const SONGS = PRO ? PRO.songs : [['golden-fields', 'Golden Fields', 'Krobonil and 0zone0ne', .06, 1, 60, 0], ['cheese', 'Cheese Chase', 'Kitencatys', .16, 2, 62, 0], ['overworld', 'Overworld', '0zone0ne', .28, 3, 66, 0], ['jumping-to-the-stars', 'Jumping to the Stars', 'GeekPenguinBR and Heuchi1', .42, 3, 70, 1], ['seedcup', 'The Seed Cup', 'Kitencatys', .52, 4, 74, 1], ['secret-garden', 'Secret Garden', 'DJ Helium', .6, 5, 78, 1], ['tinypaws', 'Tiny Paws, Big Race', 'Kitencatys', .7, 5, 82, 2], ['valley', 'Valley', 'DJ Helium', .78, 6, 86, 2], ['hacienda', 'Hacienda', 'Claude Werner', .89, 6, 92, 2], ['sky-vibe', 'Sky Vibe', 'Speedsound', 1, 7, 100, 3]]
  .map(([f, n, a, k, L, t, d]) => ({ id: f, name: n, by: a, k, L, t, d, url: 'music/' + f + '.mp3', grid: BEATS[f] }));
let cur = store.get('song2', SONGS[0].id), ready = null, src = null, startAt = 0, loadId = 0;
const IDB = () => new Promise((ok, no) => { const q = indexedDB.open('papersky', 1); q.onupgradeneeded = () => q.result.createObjectStore('songs', { keyPath: 'id' }); q.onsuccess = () => ok(q.result); q.onerror = no });
const setDiff = (s, d) => { s.d = d;[, s.k, s.L, s.t] = DIFF[d]; return s };
const keyOf = s => PRO ? s.id + ':' + s.d : s.id;
const song = () => SONGS.find(s => s.id === cur) || SONGS[0];
/* load a song and take over its beats; own songs are analysed here */
async function loadSong() {
  const id = ++loadId, s = song(); ready = null; label();
  try {
    const d = await (await fetch(s.url)).arrayBuffer(), b = await new OfflineAudioContext(1, 1, 44100).decodeAudioData(d);
    if (id !== loadId) return false; if (!s.grid) { await new Promise(r => setTimeout(r, 30)); s.grid = findBeats(b) } if (!(s.grid.b.length >= 8)) throw 0;
    ready = b; grid = s.grid; label(); return true;
  } catch (e) { if (id !== loadId) return false; if (s.mine) { PRO.broken?.(s); cur = SONGS[0].id; songUI(); return loadSong() } return false }
}
function musStop() { if (src) { try { src.stop() } catch { } src.disconnect(); src = null } }
function musStart(at) { musStop(); if (!AC || !ready) return; src = AC.createBufferSource(); src.buffer = ready; src.loop = true; src.loopStart = grid.a; src.loopEnd = grid.a + grid.len; src.connect(musG); const r = ((at % grid.len) + grid.len) % grid.len, w = AC.currentTime + .04; src.start(w, grid.a + r); startAt = w - at; clk = at - .04 }
function tickClock(dt) {
  clk += dt;
  if (src && AC.state === 'running') { const t = AC.currentTime - startAt - (AC.outputLatency || AC.baseLatency || 0) - SET.delay / 1000, e = t - clk; clk += abs(e) > .25 ? e : clamp(e * .12, -dt * .5, dt * .5) }
  bp = beatPos(clk);
}
const done = store.get('done', {});
/* ---------- screens ---------- */
let scr = 'hello', back = 'title'; const SCR = ['hello', 'title', 'songs', 'setts', 'paused', 'credits', ...(PRO ? PRO.screens : [])];
function show(n) { const f0 = scr; scr = n; for (const s of SCR) $(s).hidden = s !== n; $('hud').hidden = n !== ''; if (n === 'songs') { songUI(); label() } if (n === 'setts') { back = f0; OPT.draw($('options')) } PRO?.shown?.(n, f0); const f = n && n !== 'hello' && $(n).querySelector(n === 'songs' ? '#play' : '.btn'); if (f && matchMedia('(pointer:fine)').matches) f.focus({ preventScroll: true }) }
function songRow(to, n, s, on, f, extra) {
  const d = document.createElement('div'), q = done[keyOf(s)] || 0; d.className = 'row' + (on ? ' on' : ''); d.innerHTML = '<button class="pick"><i></i><span><b></b><small></small></span><em><span class="hard"></span><span></span></em></button>'; const p = d.firstChild;
  p.children[0].textContent = n; p.querySelector('b').textContent = s.name; p.querySelector('small').textContent = s.by || ''; const h = p.querySelector('.hard'); h.textContent = DIFF[s.d][0]; h.style.setProperty('--c', HC[s.d]); h.nextSibling.textContent = q >= 100 ? 'Done' : q ? q + '%' : ''; p.onclick = f; if (extra) d.append(extra); to.append(d); return d;
}
function songUI() {
  const A = $('ours'), y = A.scrollTop; let sel; A.textContent = ''; SONGS.filter(s => !s.mine).forEach((s, i) => { const on = s === song(), d = songRow(A, i + 1, s, on, () => choose(s.id)); if (on) sel = d }); PRO?.songUI?.();
  A.scrollTop = y; if (sel) see1(sel);
}
const see1 = d => { const L = d.parentNode, y = d.offsetTop - L.offsetTop; if (y < L.scrollTop || y + d.offsetHeight > L.scrollTop + L.clientHeight) L.scrollTop = y - 60 };
document.querySelectorAll('[data-to]').forEach(b => b.onclick = () => { snd('page', .7); show(b.dataset.to) });
document.querySelector('#setts .foot .btn').onclick = () => { snd('page', .7); show(back === 'paused' ? 'paused' : 'title') };
function hello() { if (scr !== 'hello') return; wake(); show('title'); if (ready && mode === 'menu') { musStart(0); begin(true) } }
$('hello').onclick = hello; $('demo').hidden = !!PRO;
/* a setting changed */
function apply(id) {
  if (id === 'music' && musG) musG.gain.value = .62 * SET.music; if (id === 'shadow') sun.castShadow = SET.shadow; if (id === 'quality') { ratio = quality(); resize() }
  if (id === 'clouds') { clouds.visible = SET.clouds > 0; cg.instanceCount = SET.clouds === 1 ? 14 * PUFF : CN } if (id === 'lines') streak.visible = SET.lines; if (id === 'bits') bits.visible = SET.bits; if (id === 'trail') trails.forEach(t => { t.me.visible = SET.trail; t.pts = [] });
  if (id === 'showfps') $('fps').hidden = !SET.showfps; if (id === 'bar' || id === 'metres') { $('bar').style.visibility = $('flag').style.visibility = SET.bar ? '' : 'hidden'; $('left').hidden = !SET.metres }
}
const quality = () => ({ low: .75, mid: 1.25, high: devicePixelRatio || 1 }[SET.quality] ?? min(devicePixelRatio || 1, 2));
['shadow', 'quality', 'clouds', 'lines', 'bits', 'trail', 'showfps', 'bar'].forEach(apply);
async function choose(id) { // pick a song: it plays, and its level flies by behind the menu
  wake(); const same = id === cur && ready; if (paused) { paused = false; mode = 'menu' } cur = id; label(); store.set('song2', id); songUI();
  if (!same) { musStop(); if (!await loadSong()) return; songUI() } if (mode !== 'menu') return; musStart(0); begin(true);
}


/* ---------- game ---------- */
let mode = 'menu', lives = 10, plan = [], gates = [], marks = [], mark = 0, LV = 34, endS = 0, startS = 0, speed = 50, sB = 0, cB = 0, time = 0, deadT = 0, shake = 0, paused = false, safe = 0;
function rngOf(seed) { let a = seed * 7919 + 13; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
const sAt = c => sB + speed * (c - cB);
/* the obstacles a song may use: every song brings new ones */
const seedOf = id => [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 99991, 7);
function build() {
  const S = song(), n0 = SONGS.indexOf(S), L = S.L || n0 + 1, r = rngOf(seedOf(PRO ? S.id + S.d : S.id));
  gates.forEach(m => m.free()); gates = []; K = S.k; speed = lerp(48, 124, K); LV = lerp(34, 92, K); resize(); sB = startS = 0; cB = 0;
  const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
  const pool = ORDER.filter(o => o[1] <= L).map(o => o[0]), fresh = mix(ORDER.filter(o => o[1] === L).map(o => o[0])), hard = HARD.filter(t => pool.includes(t) && (L < 6 || t !== 'domino')), total = min(S.t, grid.len - 3);
  let b = ceil(beatPos(3) / 4) * 4, x = 0, y = 0, prev = null, ph = 0, bag = [], hbag = []; marks = [0];
  const gapB = (q, at) => [1, 2, 3, 4, 6, 8].find(g => beatT(at + g) - beatT(at) >= q) || 8; // counted from this very beat: a song may change its tempo
  const draw = () => { const h = hard.length && r() < K * .6; let q = h ? hbag : bag; if (!q.length) { q = mix((h ? hard : pool).slice()); h ? hbag = q : bag = q } return q.pop() };
  /* a level is a list (plan): t = type, b = beat, x y = where the opening is, k = how hard, w = tilt, q = its own random number, i j = place in the obstacle */
  plan = []; const add = it => { const l = gates[gates.length - 1], x0 = l ? l.x + l.o[0] : 0, y0 = l ? l.y + l.o[1] : 0, g = new Gate(it.t, it.b, sAt(beatT(it.b)), it.x, it.y, it.k, rngOf(it.q), { v: speed, mv: [it.x - x0, it.y - y0], goal: [it.i, it.j], ...(it.w ? { want: it.w } : {}) }); gates.push(g); plan.push(it); return g };
  const mark1 = b => { if (beatT(b) - (marks.length > 1 ? beatT(gates[marks[marks.length - 1]].b) : 0) > lerp(12, 19, K)) marks.push(gates.length) };
  const finish = b => { gates.push(new Gate('finish', b, sAt(beatT(b)), 0, 0, 1, r, { v: speed, mv: [1, 0], goal: [0, 0] })); endS = gates[gates.length - 1].s };
  if (S.level) { let last = 0; for (const it of S.level) { mark1(it.b); add({ ...it }); last = it.b } if (marks[marks.length - 1] >= gates.length && marks.length > 1) marks.pop(); return finish(ceil((last + gapB(1.6, last)) / 4) * 4) }
  const put = (type, k, ex = {}) => { // choose where the opening goes: only as far as the plane can move in time
    const l = gates[gates.length - 1], t = max(.2, (l ? beatT(b) - beatT(l.b) - l.len / speed : 2) - .22), reach = min(lerp(7, 17, k), LV * t * lerp(.28, .8, k)) * (ex.soft || 1), x0 = x, y0 = y;
    if (l) for (let i = 0; i < 12; i++) { const a = r() * 6.28, q = reach * lerp(.45, .75, k) + reach * r() * lerp(.55, .25, k) * (1 - i / 12); x = x0 + cos(a) * q; y = y0 + sin(a) * q * .8; if (abs(x) < 8 && abs(y) < 7) break }
    x = clamp(x, -8, 8); y = clamp(y, -7, 7); const n2 = v => Math.round(v * 100) / 100, g = add({ t: type, b, x: n2(x), y: n2(y), k: n2(k), q: floor(r() * 1e6), i: n2(clamp(x - (r() - .5) * 4, -8, 8)), j: n2(clamp(y - (r() - .5) * 3, -7, 7)), ...(ex.want ? { w: ex.want } : {}) }); x = g.x + g.o[0]; y = g.y + g.o[1];
  };
  while (beatT(b) < total) {
    const at = beatT(b) / total, k = clamp(K * .88 + at * .12, 0, 1), need = lerp(.8, .36, k), fast = lerp(.62, .22, k);  // a song also gets a bit harder towards its end
    mark1(b);
    let type = ph % 3 !== 2 && fresh.length ? fresh.pop() : draw(); if (type === prev) type = draw(); prev = type; ph++;
    const times = (n, q, f) => { for (let i = 0; i < n; i++) { f(i); b += gapB(i < n - 1 ? q : need, b) } };
    if (type === 'run') { const w0 = r() < .5 ? 1 : -1; times(4 + 2 * floor(K * 2.4), fast, i => put('slit', k, { soft: .4, want: k > .7 && i % 4 === 3 ? 'v' : i % 2 ? -w0 : w0 })); continue }
    if (type === 'flap') { times(4 + floor(K * 4.5), fast, () => put('flap', k)); continue }
    if (type === 'balls') { times(3 + floor(K * 2.5), fast * 1.35, () => put('balls', k, { soft: .8 })); continue }
    if (needsTilt(type)) { const w0 = r() < .5 ? 1 : -1, n = 1 + floor(K * 3.4); times(n, max(fast * 1.3, .3), i => put(type, k, { soft: n > 1 ? .5 : .8, ...(n > 1 && { want: i % 2 ? -w0 : w0 }) })); continue }
    if (FAST.has(type) && K > .2) { times(2 + floor(K * 4.4), max(fast * 1.35, .3), () => put(type, k, { soft: .85 })); continue }
    const slow = /^(ttt|bars|fort|book)$/.test(type)  ? 1.2 : 1, n = 1 + floor(r() * 1.7);
    for (let i = 0; i < n; i++) { put(type, k); b += gapB(need * slow, b) }
  }
  finish(ceil(b / 4) * 4);
}
/* fresh = the whole song, otherwise back to the last bookmark. The song always jumps to the same place */
function begin(fresh) {
  if (fresh) { build(); mark = 0; lives = SET.planes || Infinity }
  const g = gates[marks[mark]], c = mark ? beatT(g.b) - 2.6 : 0; clk = c; bp = beatPos(c); if (src) musStart(c); clk = c;
  const p = gates[marks[mark] - 1], e = p && p.at ? p.at(p.len) : [0, 0], x = p ? p.x + p.o[0] + e[0] : 0, y = p ? p.y + p.o[1] + e[1] : 0;
  Object.assign(pl, { x, y, tx: x, ty: y, vx: 0, vy: 0, s: sAt(c), roll: 0 }); cam.position.set(x, y + CAMY, CAMZ - pl.s); trails.forEach(t => t.pts = []);
  gates.forEach((m, i) => { m.off = i < marks[mark]; if (!m.off) { m.passed = false; m.paint.r.value = 0 } });
  for (let i = 0; i < CL; i++) putCloud(i, pl.s + random() * 640 - 10); plane.visible = true; safe = 0; hud();
}
const pct = () => clamp(floor((pl.s - startS) / (endS - startS) * 100), 0, 100);
function save(p) { const id = keyOf(song()); if (p > (done[id] || 0)) { done[id] = p; store.set('done', done) } }
function hud() { $('lvl').textContent = song().name; $('lives').querySelector('span').textContent = lives; $('lives').style.visibility = lives === Infinity ? 'hidden' : '' }
function bump(id) { const e = $(id); e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump') }
function big(t) { const b = $('big'); b.textContent = t; b.classList.remove('go'); void b.offsetWidth; b.classList.add('go') }
function label() { $('play').querySelector('span').textContent = ready ? 'Play' : 'Loading'; $('play').disabled = !ready }
function toMenu() { mode = 'menu'; paused = false; if (PRO?.leave?.()) return; show('songs'); begin(true); document.exitPointerLock?.() }
function pause() { if ((mode !== 'play' && mode !== 'dead') || paused) return; paused = true; save(pct()); musStop(); document.exitPointerLock?.(); show('paused') }
function fly(fresh) {
  wake(); if (!ready) return; snd('page', .8); show(''); tilts.length = 0; lx = ly = 0; jx = jy = 0;
  if (fresh) { mode = 'play'; musStart(0); begin(true); if (SET.title) big(song().name) } else musStart(clk);
  paused = false; if ((SET.move === 'mouse' || SET.move === 'stick') && matchMedia('(pointer:fine)').matches) lock(); document.activeElement?.blur();
}
$('play').onclick = $('again').onclick = () => fly(true); $('cont').onclick = () => fly(false); $('psett').onclick = () => { snd('page', .7); show('setts') };
$('leave').onclick = () => { snd('page', .7); toMenu(); if (ready && mode === 'menu') { musStart(0); begin(true) } };
$('pause').onclick = () => { snd('tap', .7); pause() };
document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); AC?.suspend() } else AC?.resume() });

/* ---------- steering and tilting ---------- */
const keys = {}, C = $('c'), tilts = []; let jx = 0, jy = 0, pid = null, lx = 0, ly = 0, locked = false, refused = false, skip = 0, tiltT = 0, tiltD = 0;
const lock = () => { try { C.requestPointerLock ? C.requestPointerLock()?.catch?.(() => { refused = true }) : refused = true } catch { refused = true } };
document.addEventListener('pointerlockerror', () => { refused = true });
const steer = (dx, dy, k) => { pl.tx += dx * k * SET.sens; pl.ty -= dy * k * SET.sens * (SET.inv ? -1 : 1) };
const tiltOn = (id, d) => { if (mode !== 'play' || paused) return; if (SET.swap) d = -d; if (SET.hold === 'switch') { const on = tilts[0]?.d === d; tilts.length = 0; if (!on) tilts.push({ id: 'x', d }); tiltT = 0; return } const i = tilts.findIndex(t => t.id === id); if (i >= 0) tilts.splice(i, 1); tilts.push({ id, d }); tiltD = d; tiltT = time + .26 };
const tiltOff = id => { const i = tilts.findIndex(t => t.id === id); if (i >= 0) tilts.splice(i, 1) };
const tiltNow = () => tilts.length ? tilts[tilts.length - 1].d : time < tiltT ? tiltD : 0;
C.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse') return;
  if (pid === null) { pid = e.pointerId; lx = e.clientX; ly = e.clientY; try { C.setPointerCapture(pid) } catch { } }
});
C.addEventListener('mousedown', e => { if (mode !== 'play' || paused || e.sourceCapabilities?.firesTouchEvents) return; e.preventDefault(); if (SET.move === 'drag') { drag = true; lx = e.clientX; ly = e.clientY; return } if (e.button === 0) tiltOn('m0', -1); if (e.button === 2) tiltOn('m2', 1); if (!locked && (SET.move === 'mouse' || SET.move === 'stick')) lock() });
let drag = false; addEventListener('mouseup', e => { drag = false; tiltOff('m' + e.button) });
addEventListener('contextmenu', e => { if (!scr || scr === 'edit' || APP) e.preventDefault() });
C.addEventListener('pointermove', e => {
  if (mode !== 'play' || paused) return;
  if (e.pointerType === 'mouse') {
    const M = SET.move; if (M === 'keys') return; if (M === 'drag') { if (drag) { steer(e.clientX - lx, e.clientY - ly, .05); lx = e.clientX; ly = e.clientY } return }
    if (M === 'stick') { if (locked) { if (skip) { skip--; return } if (hypot(e.movementX, e.movementY) < 400) { jx = clamp(jx + e.movementX * .006 * SET.sens, -1, 1); jy = clamp(jy + e.movementY * .006 * SET.sens, -1, 1) } } else { const q = min(innerWidth, innerHeight) * .4; jx = clamp((e.clientX - innerWidth / 2) / q, -1, 1); jy = clamp((e.clientY - innerHeight / 2) / q, -1, 1) } return }
    if (locked) { if (skip) { skip--; return } if (hypot(e.movementX, e.movementY) < 400) steer(e.movementX, e.movementY, .035) } // browsers sometimes report one huge jump that nobody made
    else if (refused || M === 'point') { const q = AX / (min(innerWidth, innerHeight) * .42) * (M === 'point' ? SET.sens : 1); pl.tx = (e.clientX - innerWidth / 2) * q; pl.ty = (innerHeight / 2 - e.clientY) * q * (SET.inv ? -1 : 1) } // no locked mouse here: the plane is where the pointer is
    else { if (lx || ly) steer(e.clientX - lx, e.clientY - ly, .035); lx = e.clientX; ly = e.clientY }
    return;
  }
  if (e.pointerId === pid) { steer(e.clientX - lx, e.clientY - ly, 26 / clamp(min(innerWidth, innerHeight), 300, 700)); lx = e.clientX; ly = e.clientY }
});
for (const n of ['pointerup', 'pointercancel']) C.addEventListener(n, e => { if (e.pointerId === pid) pid = null });
for (const [id, d] of [['tl', -1], ['tr', 1]]) { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); tiltOn(id, d); try { b.setPointerCapture(e.pointerId) } catch { } }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, () => tiltOff(id)) }
document.addEventListener('pointerlockchange', () => { const w = locked; locked = document.pointerLockElement === C; lx = ly = 0; if (locked) { refused = false; skip = 1 } if (w && !locked && !paused && mode === 'play') pause() });
addEventListener('keydown', e => {
  if (e.repeat) return; if (!scr) { keys[e.code] = 1; if (e.code === 'KeyQ') tiltOn('kq', -1); if (e.code === 'KeyE') tiltOn('ke', 1) }
  if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && e.code !== 'Escape') return; if (scr === 'hello') { if (/Enter|Space|Escape/.test(e.code)) { e.preventDefault(); hello() } return }
  if (/Arrow|Space/.test(e.code) && mode === 'play' && !paused) e.preventDefault();
  if (PRO?.key?.(e)) return;
  if (e.code === 'Escape' && scr === 'setts') show(back === 'paused' ? 'paused' : 'title'); else if (e.code === 'Escape' && (scr === 'songs' || scr === 'credits')) show('title'); else if (e.code === 'Escape' || e.code === 'KeyP') { if (scr === 'paused') fly(false); else if (!scr) pause() }
});
addEventListener('keyup', e => { keys[e.code] = 0; tiltOff('k' + e.code.slice(-1).toLowerCase()) }); addEventListener('blur', () => { for (const k in keys) keys[k] = 0; tilts.length = 0 });

/* ---------- flying ---------- */
const next = () => gates.find(g => !g.off && g.s + g.len + 2 > pl.s); // only the menu's own plane uses this
const goal = g => { const p = g.at ? g.at(pl.s - g.s + speed * .06) : [0, 0]; return [g.x + g.o[0] + p[0], g.y + g.o[1] + p[1]] };
let botTilt = 0, botG = null, botAt = 0, botLag = 0;
function bot() { let g = next(); botTilt = 0; if (!g) return; if (botLag) { if (g !== botG) { if (!botAt) botAt = time + botLag; if (time < botAt) return; botG = g; botAt = 0 } } [pl.tx, pl.ty] = goal(g); if (g.tiltAt) botTilt = g.tiltAt(pl.s - g.s); else if (g.tilt && g.s - pl.s < speed * .2) botTilt = g.tilt === 'v' ? 1 : g.tilt }
function crash() {
  mode = 'dead'; deadT = 1.1; lives--; save(pct()); plane.visible = false; shake = 1; burst(46, false, speed * .15); snd('crash', 1); snd('thud', .8); hud(); bump('lives'); try { navigator.vibrate?.(60) } catch { }
}
function step(dt, god) {
  time += dt; const c0 = clk; tickClock(dt); const to = max(pl.s, sAt(clk)), ds = to - pl.s, bp0 = beatPos(c0); if (ds > speed * dt * 2.5) safe = time + .5; // the device froze for a moment: don't punish it
  const auto = mode === 'menu' || mode === 'edit' || god === 2;
  if (auto) bot(); else {
    const kx = (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0), ky = (keys.ArrowUp || keys.KeyW ? 1 : 0) - (keys.ArrowDown || keys.KeyS ? 1 : 0); const kq = LV * .85 * SET.kspeed * dt, z = v => abs(v) < .08 ? 0 : v; pl.tx += kx * kq; pl.ty += ky * kq * (SET.inv ? -1 : 1); if (SET.move === 'stick') { pl.tx += z(jx) * LV * dt; pl.ty -= z(jy) * LV * dt * (SET.inv ? -1 : 1) }
  }
  /* only the player moves the plane: nothing here may pull, push or drag it */
  pl.tx = clamp(pl.tx, -AX, AX); pl.ty = clamp(pl.ty, -AY, AY);
  let wx = (pl.tx - pl.x) * 20, wy = (pl.ty - pl.y) * 20; const q = hypot(wx, wy); if (q > FLY) { wx *= FLY / q; wy *= FLY / q }
  const e = 1 - Math.exp(-dt * 80); pl.vx += (wx - pl.vx) * e; pl.vy += (wy - pl.vy) * e;
  const td = auto ? botTilt : tiltNow(); pl.roll += ((td ? -td * TILT : clamp(-pl.vx * .009, -.3, .3)) - pl.roll) * (1 - Math.exp(-dt * (td ? 30 : 16)));
  const tilted = abs(pl.roll) > .7, n = max(1, ceil(ds / .4)), rx = cos(pl.roll) * WING * (tilted ? .6 : 1), ry = sin(pl.roll) * WING;
  for (let i = 1; i <= n; i++) {
    pl.x += pl.vx * dt / n; pl.y += pl.vy * dt / n; pl.s += ds / n;
    if (mode === 'play' && time > safe) for (const m of gates) { if (m.off) continue; const d = pl.s - m.s; if (d < -4) break; if (d > m.len + 4) continue; const x = pl.x - m.x, y = pl.y - m.y, u = lerp(bp0, bp, i / n) - m.b; if (m.hit(x, y, d + .8, u) || m.hit(x + rx, y + ry, d, u) || m.hit(x - rx, y - ry, d, u)) { crash(); return m.type } }
  }
}
function finishLevel() {
  burst(70, true, speed); if (mode === 'edit') { PRO.stop(); return } if (mode === 'menu') { begin(true); return }
  PRO?.won?.(!(done[keyOf(song())] >= 100)); save(100); big('You did it!'); mode = 'won'; deadT = 4.5;
}
/* after a song: back to the list with the next, harder one ready */
async function nextSong() { musStop(); const L = SONGS.filter(s => !s.mine), i = L.indexOf(song()), SONGS_ = L; if (!PRO?.testing?.() && i >= 0 && i < L.length - 1) { cur = SONGS_[i + 1].id; store.set('song2', cur); ready = null } toMenu(); if (!ready) await loadSong(); if (ready && mode === 'menu') { musStart(0); begin(true); songUI() } }

let last = 0, slow = 0, frames = 0, fpsN = 0, fpsT = 0;
function render(dt) {
  if (!paused) {
    if (mode === 'play' || mode === 'menu' || mode === 'edit' && PRO.playing()) step(dt); else if (mode === 'edit') PRO.still();
    else { time += dt; tickClock(dt); if (mode === 'won') { pl.s += speed * dt; pl.vx *= .95; pl.vy *= .95; pl.roll += dt * 5; if (random() < dt * 5) burst(12, true, speed); if ((deadT -= dt) < 0) nextSong() } else if ((deadT -= dt) < 0) { if (lives <= 0) { musStop(); toMenu() } else { mode = 'play'; begin(false) } } }
    if ((mode === 'play' || mode === 'menu' || mode === 'edit' && PRO.playing()) && pl.s >= endS) finishLevel();
  }
  const bf = bp - floor(bp), pulse = Math.exp(-bf * 5);
  skyU.spin.value = SET.sun ? (floor(bp) + snap(bf)) * PI / 24 : 0; skyU.puls.value = SET.sun ? pulse : 0;
  plane.position.set(pl.x, pl.y, -pl.s); plane.rotation.set(clamp(pl.vy * .012, -.45, .45) - .06, -pl.vx * .006, pl.roll, 'YXZ'); plane.updateMatrixWorld();
  const e = 1 - Math.exp(-dt * 9); cam.position.x += (pl.x - cam.position.x) * e; cam.position.y += (pl.y + CAMY - cam.position.y) * e; cam.position.z = -pl.s + CAMZ;
  shake = max(0, shake - dt * 1.8); const sh = SET.shake ? shake * shake * .9 : 0;
  cam.rotation.set(-.085 + sin(time * 71) * .02 * sh, sin(time * 83) * .02 * sh, (SET.lean ? pl.roll * .1 : 0) + sin(time * 60) * .05 * sh); cam.updateMatrixWorld(); PRO?.camera?.(dt);
  sky.position.copy(cam.position); seeU.value.copy(plane.position);
  sun.position.set(pl.x + 32, pl.y + 66, -pl.s + 26); sun.target.position.set(pl.x, pl.y, -pl.s - 32); sun.target.updateMatrixWorld();
  if (mode === 'play') while (mark < marks.length - 1 && pl.s > gates[marks[mark + 1]].s - speed * 2.6) mark++;
  for (const m of gates) {
    const d = pl.s - m.s, u = bp - m.b; if (m.off || d > m.len + 15 || d < -430) { m.g.visible = false; continue }
    m.update(u);
    if (u > -.8 && mode !== 'dead') { if (!m.paint.r.value && !look.trail) trailTo.set(m.cols[0]).lerp(new T.Color('#fff'), .45); m.paint.r.value = max(m.paint.r.value, clamp((u + .8) * 1.1, .001, 2)) }
    if (!m.passed && d > 0) { m.passed = true; if (mode === 'play' && m.type !== 'finish') { if (m.tilt && SET.check) snd('check', .55); PRO?.passed?.(m) } }
  }
  trailCol.lerp(trailTo, 1 - Math.exp(-dt * 3)); if (!paused && SET.trail) trail(); trails.forEach(t => t.me.visible = plane.visible && SET.trail && scr !== 'shop');
  for (let i = 0; i < CL; i++) if (cloudS[i] < pl.s - 24) putCloud(i, pl.s + 560 + random() * 80);
  for (let i = 0; i < SN; i++) { const p = sp[i]; if (!paused && mode !== 'dead') p[2] -= speed * 1.7 * dt; if (p[2] < -8) { p[2] += 130; const a = random() * 6.28, q = 8 + random() * 26; p[0] = cos(a) * q; p[1] = sin(a) * q } streak.setMatrixAt(i, M4.makeTranslation(cam.position.x + p[0], cam.position.y + p[1], cam.position.z - p[2])) } streak.instanceMatrix.needsUpdate = true;
  let any = false; for (let i = 0; i < BN; i++) { const b = bp_[i]; if (b.l <= 0) continue; any = true; b.l -= dt; b.vy -= 9 * dt; b.vx *= 1 - dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.r += dt * 8; const s = b.l > 0 ? min(1, b.l * 3) : 0; bits.setMatrixAt(i, M4.compose(V.set(b.x, b.y, b.z), Q.setFromEuler(E.set(b.r, b.r * .7, b.r * .3)), S1.set(s * 1.5, s * 1.5, s))) } if (any) bits.instanceMatrix.needsUpdate = true;
  if (windG) windG.gain.value += ((mode === 'play' && !paused ? .1 * SET.wind * min(1, SET.fx * 4) : 0) - windG.gain.value) * .05;
  if (frames % 4 === 0 && !scr) { $('bar').style.setProperty('--p', clamp((pl.s - startS) / (endS - startS), 0, 1) * 100 + '%'); if (SET.metres) { const m = max(0, Math.round((endS - pl.s) / 3)) + ' m'; if ($('left').textContent !== m) $('left').textContent = m } }
  if (!window.PS?.noDraw) R.render(scene, cam);
}
function loop(now) {
  requestAnimationFrame(loop); if (SET.fps && now - last < 1000 / SET.fps - 1.2) return; const raw = (now - last) / 1000; last = now; frames++; fpsN++; if (now - fpsT > 500) { if (SET.showfps) $('fps').textContent = Math.round(fpsN * 1000 / (now - fpsT)); fpsT = now; fpsN = 0 }
  if (raw < .2 && raw > .024 && !SET.fps && SET.quality === 'auto') slow++; else slow = max(0, slow - 1);
  if (slow > 70) { slow = 0; if (ratio > 1.3) { ratio = max(1.25, ratio * .75); resize() } else if (sun.castShadow) sun.castShadow = false; else if (ratio > .8) { ratio = .8; resize() } }
  render(clamp(raw, .001, .05));
}
/* what the paid game may use */
const API = { $, T, store, SONGS, DIFF, HC, setDiff, keyOf, songRow, see1, song, choose, loadSong, show, songUI, label, begin, build, fly, flyAt(t) { fly(true); for (let i = marks.length - 1; i > 0; i--) if (beatT(gates[marks[i]].b) <= t) { mark = i; begin(false); break } }, wake, snd, musStart, musStop, IDB, done, look, planeMat, planeInk, plane, cam, pl, SET, needsTilt, sky0(s = pl.s) { trails.forEach(t => t.pts = []); for (let i = 0; i < CL; i++) putCloud(i, s + random() * 640 - 10) }, moveGate(m, x, y) { m.x = clamp(x - m.o[0], -MIDX, MIDX); m.y = clamp(y - m.o[1], -MIDY, MIDY); m.g.position.set(m.x, m.y, -m.s); m.paint.hit.value.set(m.x, m.y, -m.s) }, CAMZ, CAMY, ORDER, Gate, scene, trailTo, trailCol, keys, clouds, clamp, lerp, beatT, beatPos, sAt, findBeats, APP,
  get scr() { return scr }, get mode() { return mode }, set mode(v) { mode = v }, get plan() { return plan }, get gates() { return gates }, get grid() { return grid }, get ready() { return ready }, get clk() { return clk }, set clk(v) { clk = v; bp = beatPos(v) }, get endS() { return endS }, get speed() { return speed }, get lives() { return lives }, get cur() { return cur }, set cur(v) { cur = v }, set paused(v) { paused = v }, bot };
if (PRO) await PRO.start(API);
if (!SONGS.some(s => s.id === cur)) cur = SONGS[0].id;
songUI(); label(); grid = song().grid || grid; begin(true); last = performance.now(); if (!window.PS_TEST) requestAnimationFrame(loop);
loadSong().then(ok => { songUI(); if (ok && mode === 'menu') { if (scr !== 'hello') musStart(0); begin(true) } });

if (window.PS_TEST) window.PS = { SET, OPT, API, keyOf, get plan() { return plan }, show, hello, fly, get scr() { return scr }, cam, snapcam() { cam.position.x = pl.x; cam.position.y = pl.y + CAMY }, R, Gate, ORDER, STRUCT, build, choose, set lag(v) { botLag = v }, pl, step, render, begin, song: SONGS, get marks() { return marks }, get mark() { return mark }, get lives() { return lives }, get gates() { return gates }, get endS() { return endS }, get bp() { return bp }, get clk() { return clk }, use(i) { cur = SONGS[i].id; grid = SONGS[i].grid }, set mode(v) { mode = v }, get mode() { return mode }, get ready() { return !!ready }, get src() { return src } };
