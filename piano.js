import * as T from './lib/three.module.min.js';
import { GLTFLoader } from './lib/GLTFLoader.js';
import { RoomEnvironment } from './lib/RoomEnvironment.js';
import { unpack, black, kx, OFF, ZN } from './motion.js';

const LOW = [-.043, -.012, -.011, -.012, -.014], HIGH = [.047, .012, .011, .012, .031];
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sm = x => { x = clamp(x); return x * x * (3 - 2 * x); }, mix = (a, b, w) => a + (b - a) * w;
const V = (...a) => new T.Vector3(...a);

export async function piano(canvas) {
  const get = async (u, k) => (await fetch(u))[k]();
  const [meta, hb, glb] = await Promise.all([get('p/hand.json', 'json'), get('p/hand.bin', 'arrayBuffer'), new GLTFLoader().loadAsync('p/piano.bin')]);
  const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.setClearColor(0xffffff);
  const S = new T.Scene(), pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(new RoomEnvironment(), .03).texture; S.environmentIntensity = .34; S.fog = new T.Fog(0xffffff, 1.6, 2.6);
  const cam = new T.PerspectiveCamera(26, 1, .05, 6);
  const sun = new T.DirectionalLight(0xfff1df, 2.35); sun.position.set(-.55, 1.1, .35); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); Object.assign(sun.shadow.camera, { left: -.75, right: .75, top: .4, bottom: -.4, near: .2, far: 2.4 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .0006; sun.shadow.radius = 5; S.add(sun, sun.target);

  /* piano */
  const keys = []; const phys = { ivory: { color: 0xf4f1ea, roughness: .26 }, ebony: { color: 0x0b0b0c, roughness: .32 }, gloss: { color: 0x050506, roughness: .12 }, felt: { color: 0x7a0f18, roughness: 1 }, dark: { color: 0x020202, roughness: 1 } }, mats = {}; for (const k in phys) mats[k] = new T.MeshStandardMaterial(phys[k]);
  glb.scene.traverse(o => { if (!o.isMesh) return; o.material = mats[o.material.name]; o.receiveShadow = true; o.castShadow = o.material.name !== 'x' && o.material === mats.ebony; const q = /^k(\d+)$/.exec(o.name); if (q) { keys[+q[1]] = o; o.material = o.material.clone(); o.userData.n = +q[1]; } }); S.add(glb.scene);

  /* hands: four looks, the same bones */
  const LOOKS = ['real'];
  const skins = { real: new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .52, sheen: .4, sheenRoughness: .5, sheenColor: new T.Color(0xff8a68) }) };
  const pole = sd => V(-.80 * sd, .60, 0).normalize(), nailUp = sd => V(-.93 * sd, .30, -.2).normalize(), hands = [0, 1].map(h => { const root = new T.Group(), bones = Array.from({ length: 16 }, () => new T.Bone()); bones.forEach(b => root.add(b)); S.add(root); return { root, bones, sd: h ? -1 : 1, looks: {}, roll: 0 }; });
  function build(name, H) {
    const m = meta[name], sd = H.sd, g = new T.BufferGeometry(), n = m.nv, pos = new Float32Array(n * 3), ip = new Int16Array(hb, m.pos, n * 3), nr = new Int8Array(hb.slice(m.nor, m.nor + n * 4)); for (let i = 0; i < n * 3; i++) pos[i] = ip[i] / 1e5 * (i % 3 ? 1 : sd); if (sd < 0) for (let i = 0; i < n; i++) nr[i * 4] *= -1;
    const col = new Float32Array(n * 3), c8 = new Uint8Array(hb, m.col, n * 4), c = new T.Color(); for (let i = 0; i < n; i++) { c.setRGB(c8[i * 4] / 255, c8[i * 4 + 1] / 255, c8[i * 4 + 2] / 255, T.SRGBColorSpace); col.set([c.r, c.g, c.b], i * 3); }
    const ix = (m.big ? new Uint32Array(hb, m.idx, m.ni) : new Uint16Array(hb, m.idx, m.ni)).slice(); if (sd < 0) for (let i = 0; i < ix.length; i += 3) { const q = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = q; }
    g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nr, 4, true)); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setAttribute('skinIndex', new T.BufferAttribute(new Uint8Array(hb, m.si, n * 4), 4)); g.setAttribute('skinWeight', new T.BufferAttribute(new Uint8Array(hb, m.sw, n * 4), 4, true)); g.setIndex(new T.BufferAttribute(ix, 1));
    const J = m.J.map(f => f.map(p => V(p[0] * sd, p[1], p[2]))), heads = [V()]; J.forEach(f => heads.push(f[0], f[1], f[2])); const sk = new T.Skeleton(H.bones, heads.map(p => new T.Matrix4().makeTranslation(-p.x, -p.y, -p.z))), grp = new T.Group();
    const put = (mat, sh) => { const k = new T.SkinnedMesh(g, mat); k.frustumCulled = false; k.castShadow = k.receiveShadow = sh; k.bind(sk, new T.Matrix4()); grp.add(k); return k; }; put(skins[name], true);
    const fing = J.map((j, f) => { const pl = f ? V(0, 1, 0) : pole(sd); return { bones: H.bones.slice(1 + f * 3, 4 + f * 3), J: j, l: [0, 1, 2].map(k => j[k].distanceTo(j[k + 1])), pl, rest: [0, 1, 2].map(k => basis(j[k + 1].clone().sub(j[k]), f ? pl : nailUp(sd)).invert()) }; });
    H.root.add(grp); return { grp, fing, r: m.r };
  }
  let look = ''; const wear = name => { look = name; for (const H of hands) { H.looks[name] ||= build(name, H); for (const k in H.looks) H.looks[k].grp.visible = k === name; H.fing = H.looks[name].fing; H.r = H.looks[name].r; } };
  function basis(d, up) { const z = d.clone().normalize(), x = up.clone().cross(z).normalize(), y = z.clone().cross(x); return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z)); }

  /* a song: when, how long, which key, how hard, which hand and finger, and the path of both hands */
  let song = null;
  const cache = {}, load = async url => use(unpack((cache[url] ||= await get(url, 'arrayBuffer')).slice(0)));
  const hash = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };
  function use(r) {
    const F = [0, 1].map(() => [[], [], [], [], []]), K = Array.from({ length: 128 }, () => []), all = r.notes; song = r; song.F = F; song.K = K; song.all = all;
    all.forEach((q, i) => { q.p = touchAt(q); F[q.h][q.f]?.push(q); K[q.n].push(q); if (!q.p) return; // where the finger is in the hand when it lets go, and where it likes to rest after that
      const [x, z] = nat(handAt(q.h, q.e), q.h, q.f); q.ox = q.p.x - x; q.oz = q.p.z - z; q.ix = hash(i) * .0032; q.iz = hash(i + .3) * .005; q.iy = hash(i + .6) * .0035; });
    song.end = all.reduce((m, q) => Math.max(m, q.e), 0) + 3; song.byEnd = all; return song; }
  // smooth reading of a track, h samples a second
  const read = (a, n, hz, t) => { const x = clamp(t * hz, 0, n - 1.001), i = x | 0, f = x - i, p0 = a[i ? i - 1 : 0], p1 = a[i], p2 = a[Math.min(n - 1, i + 1)], p3 = a[Math.min(n - 1, i + 2)]; return p1 + .5 * f * (p2 - p0 + f * (2 * p0 - 5 * p1 + 4 * p2 - p3 + f * (3 * (p1 - p2) + p3 - p0))); };
  const handAt = (h, t) => ({ x: read(song.X[h], song.nx, 80, t) / 2e4, z: read(song.B[h][0], song.nb, 20, t) / 2e4, y: read(song.B[h][1], song.nb, 20, t) / 2e4, yaw: read(song.B[h][2], song.nb, 20, t) / 1e4, pitch: read(song.B[h][3], song.nb, 20, t) / 1e4, roll: read(song.B[h][4], song.nb, 20, t) / 1e4, off: clamp(read(song.B[h][5], song.nb, 20, t) / 1e4) });
  // where a finger naturally is, and the spot on the key that is nearest to it
  const nat = (H, h, f) => [H.x + OFF[f] * (h ? -1 : 1) - H.yaw * (ZN[f] + .048), H.z + ZN[f]];
  function touchAt(q) { return q.f > 4 ? null : touchFor(handAt(q.h, q.s), q.h, q.f, q.n); }
  function touchFor(H, hh, f, n) { const q = { h: hh, f, n }, P = touch0(H, q); if (q.f && q.f < 4 || black(q.n)) return P; const sd = q.h ? -1 : 1, bx = H.x + (q.f ? .041 : -.034) * sd - H.yaw * (q.f ? .06 : .13), bz = H.z + (q.f ? .021 : .076), L = q.f ? .0755 : .0955, h = H.y - (q.f ? .008 : .026), k = L * L - (P.x - bx) ** 2 - h * h, zmin = bz - Math.sqrt(Math.max(0, k)); if (P.z < zmin) P.z = Math.min(zmin, -.004); return P; }
  function touch0(H, q) { const [x, z] = nat(H, q.h, q.f), c = kx(q.n); if (black(q.n)) return { x: clamp(x, c - .003, c + .003), z: clamp(z, -.125, -.057), y: .0125 };
    if (z > -.048 || !q.f) return { x: clamp(x, c - .007, c + .007), z: clamp(z, -.046, -.006), y: 0 }; const l = black(q.n - 1) ? kx(q.n - 1) + .0125 : c - .007, r = black(q.n + 1) ? kx(q.n + 1) - .0125 : c + .007; return { x: l > r ? (l + r) / 2 : clamp(x, l, r), z: Math.max(z, -.10), y: 0 }; }
  const last = (L, t) => { let a = 0, b = L.length; while (a < b) { const m = a + b >> 1; if (L[m].s <= t) a = m + 1; else b = m; } return a - 1; };
  const down = (q, t) => q ? sm((t - q.s + .038) / .045) * (1 - sm((t - q.e) / .07)) : 0;


  const q1 = new T.Quaternion(), tgt = V(), v = V(), d1 = V(), side = V();
  let camX = null, away = 1, awayTo = 0, mode = 'song'; const held = new Float32Array(128), press = new Float32Array(128), depth = new Float32Array(128), tips = [0, 1].map(() => Array.from({ length: 5 }, () => ({ x: 0, y: 0, z: 0, k: 0 }))), mid = V(), im = new T.Matrix4();
  // how well a finger is on its key: the key only moves with a finger on it
  const on = (q, p) => 1 - sm((Math.abs(q.x - p.x) - .005) / .008);
  function pose(t, dt) {
    depth.fill(0); const xs = [];
    hands.forEach((H, h) => {
      const sd = H.sd, tp = tips[h]; let A;
      if (mode === 'live') A = liveHand(H, h, dt, tp);
      else {
        A = handAt(h, t);
        for (let f = 0; f < 5; f++) {
          const L = song.F[h][f], i = last(L, t), a = L[i], b = L[i + 1], [nx, nz] = nat(A, h, f), q = tp[f], since = a ? t - a.e : 9, go = a ? 1 - Math.exp(-Math.max(0, since) / .5) : 0, stay = a ? Math.exp(-Math.max(0, since) / .62) : 0;
          // a free finger stays loose where it was in the hand and drifts, it never snaps back to one place
          const hy = (f ? .0165 : .0125) + (A.y - .0505) * .75; let x = nx + (a ? a.ox * stay + a.ix * go : 0) + .0016 * Math.sin(t * .83 + f * 2.1 + h), z = nz + (a ? a.oz * stay + a.iz * go : 0) + .002 * Math.sin(t * .61 + f * 1.3 + h * 2), y = hy + (a ? a.iy * go : 0) + .0018 * Math.sin(t * 1.5 + f * 1.2 + h), k = 0;
          if (a && since < .3) { const w = since < 0 ? 0 : sm(since / .24); if (since < 0) { x = a.p.x; z = a.p.z; k = 1; } y = mix(a.p.y - .0095 * down(a, t), y, w); }
          if (b) { const free = b.s - (a ? a.e : -9), g = clamp(free * .75, .06, .42), l = (t - b.s) / g + 1; if (l > 0) { const w = sm(l / .84), up = Math.min(.016, .007 + free * .05) * (.75 + b.v / 255); x = mix(x, b.p.x, w); z = mix(z, b.p.z, w); const over = b.p.y + up * (l < .55 ? sm(l / .55) : 1 - sm((l - .55) / .42)) + .003 * (1 - sm((l - .6) / .4)); y = mix(y, over, sm(l / .5)) - .0095 * down(b, t); if (l > .9) k = 1; } }
          const o = (x - nx) * sd; if (o < LOW[f]) x = nx + LOW[f] * sd; else if (o > HIGH[f]) x = nx + HIGH[f] * sd; q.x = x; q.y = y; q.z = z; q.k = k;
        }
      }
      xs.push(A.x); const r = H.root, aw = sm(away), out = Math.max(aw, A.off); r.visible = out < .995; if (!r.visible) return;
      // fingers next to each other never cross
      for (let f = 1; f < 4; f++) { const a = tp[f], b = tp[f + 1], gap = .0145 - (b.x - a.x) * sd; if (gap > 0) { const wa = a.k > .5 ? 0 : 1, wb = b.k > .5 ? 0 : 1, s = wa + wb || 1; a.x -= gap * sd * wa / s; b.x += gap * sd * wb / s; } }
      if (mode === 'song') for (let f = 0; f < 5; f++) { const L = song.F[h][f], i = last(L, t), a = L[i], b = L[i + 1]; if (a && t < a.e + .1) depth[a.n] = Math.max(depth[a.n], down(a, t) * on(tp[f], a.p)); if (b && b.s - t < .05) depth[b.n] = Math.max(depth[b.n], down(b, t) * on(tp[f], b.p)); }
      const lift = out * .045 * (1 - out * .4); r.rotation.set(A.pitch - out * .12, A.yaw + sd * out * .10, A.roll - sd * out * .12, 'YXZ'); mid.set(-.002 * sd, 0, -.147).applyEuler(r.rotation); r.position.set(A.x - mid.x + sd * out * .05, A.y + .004 - (A.pitch - .045) * .12 + lift, -.048 + A.z - mid.z + out * .44); r.updateMatrixWorld(true); im.copy(r.matrixWorld).invert();
      for (let f = 0; f < 5; f++) { const q = tp[f]; tgt.set(q.x + sd * out * .05, q.y + H.r * .8 + lift - out * .012 * (1 + f * .2), q.z + out * .44).applyMatrix4(im); reach(H.fing[f], tgt, f); }
    });
    for (let n = 21; n < 109; n++) { const d = Math.max(depth[n], press[n]) * .043; if (keys[n].rotation.x !== d) keys[n].rotation.x = d; }
    return xs;
  }
  /* hands that follow what you play: the nearest hand takes the key with the nearest free finger */
  const lv = [0, 1].map(h => ({ x: h ? -.17 : .17, vx: 0, z: 0, off: 1, idle: 9, n: [0, 0, 0, 0, 0], q: [0, 1, 2, 3, 4].map(() => ({ x: h ? -.17 : .17, y: .03, z: 0 })), hit: 0, near: true }));
  const liveOn = n => { const x = kx(n), c = lv.map((o, h) => { const sd = h ? -1 : 1; let b = 1e9, bf = -1; for (let f = 0; f < 5; f++) { if (o.n[f]) continue; if (o.n.some((m, g) => m && ((kx(m) - x) * sd > 0) !== (g > f))) continue; const own = o.n.some(Boolean), d = Math.abs(x - o.x - OFF[f] * sd) * (own ? 1.4 : 1) + (black(n) && !f ? .02 : 0) + (o.off > .5 ? Math.abs(x - (h ? -.17 : .17)) * .5 : 0); if (d < b) { b = d; bf = f; } } return [b, bf]; }), h = c[0][0] <= c[1][0] ? 0 : 1; if (c[h][1] < 0) return; const o = lv[h], f = c[h][1]; o.n[f] = n; o.hit = 1; };
  const liveOff = n => { for (const o of lv) o.n = o.n.map(m => m === n ? 0 : m); };
  function liveHand(H, h, dt, tp) {
    const o = lv[h], sd = H.sd, own = o.n.map((m, f) => m ? f : -1).filter(f => f >= 0); let tx = o.x, tz = 0; if (own.length) { let a = -9, b = 9; for (const f of own) { const r = kx(o.n[f]) - OFF[f] * sd; a = Math.max(a, r - .005); b = Math.min(b, r + .005); if (black(o.n[f])) tz = Math.min(tz, [-.045, -.014, -.009, -.015, -.035][f]); } tx = a > b ? (a + b) / 2 : clamp(o.x, a, b); o.idle = 0; } else { o.idle += dt; tx = o.x + (o.idle > .6 ? (sd * .16 - o.x) * .02 : 0); }
    const other = lv[1 - h]; if (!own.length && (o.x - other.x) * sd < .15) tx += sd * (.15 - (o.x - other.x) * sd) * .5;
    const w = own.length ? 30 : 7; { const c = o.x - tx, k = o.vx + w * c, e = Math.exp(-w * dt); o.x = tx + (c + k * dt) * e; o.vx = (o.vx - w * k * dt) * e; } o.z = mix(o.z, tz, 1 - Math.exp(-dt * 16)); o.off = clamp(o.off + (o.idle > 3 ? dt / 1.3 : -dt / .28)); o.hit *= Math.exp(-dt * 7); const t = performance.now() / 1e3;
    const A = { x: o.x, z: o.z, y: .0505 + clamp(o.idle, 0, .5) * .03 + clamp(Math.abs(o.vx) - .5, 0, 2) * .010, yaw: clamp(-(o.x - sd * .16) * .24, -.09, .12) + clamp(o.vx * .06, -.09, .09), pitch: .045 - o.hit * .03 - clamp(o.idle, 0, .6) * .12, roll: -sd * (.075 + clamp(o.idle, 0, .6) * .1), off: sm(o.off) };
    for (let f = 0; f < 5; f++) { const n = o.n[f], [nx, nz] = nat(A, h, f), s = o.q[f], q = tp[f]; let x = nx + .003 * Math.sin(t * .7 + f * 2), z = nz + .003 * Math.sin(t * .5 + f), y = (f ? .0165 : .0125) + (A.y - .0505) * .75 + .002 * Math.sin(t * 1.4 + f), r = 9; if (n) { const p = touchFor(A, h, f, n); x = p.x; z = p.z; y = p.y - .0095; r = 45; } const e = 1 - Math.exp(-dt * r); if (!n) s.x += clamp(o.vx * dt, -.1, .1); s.x = mix(s.x, x, e); s.z = mix(s.z, z, e); s.y = mix(s.y, y, 1 - Math.exp(-dt * (n ? 60 : 14))); q.x = nx + clamp((s.x - nx) * sd, LOW[f], HIGH[f]) * sd; q.y = s.y; q.z = s.z; q.k = n ? 1 : 0; }
    return A;
  }
  const u = V(), dd = V(), nn = V(), pp = V(), qx = V(), qy = V(), mb = new T.Matrix4(), qb = new T.Quaternion();
  function reach(F, t, f) {
    let [l1, l2, l3] = F.l; v.copy(t).sub(F.J[0]); const g = clamp(v.length() / ((l1 + l2 + l3) * .99), 1, 1.10); l1 *= g; l2 *= g; l3 *= g; const ln = [l1, l2, l3]; const c = f ? .55 : .7; let a = .06, b = f ? 1.6 : 1.1; const D = clamp(v.length(), .02, (l1 + l2 + l3) * .996);
    for (let i = 0; i < 13; i++) { const m = (a + b) / 2, m2 = m * (1 + c), ex = l1 + l2 * Math.cos(m) + l3 * Math.cos(m2), ey = l2 * Math.sin(m) + l3 * Math.sin(m2); if (Math.hypot(ex, ey) > D) a = m; else b = m; }
    const m2 = a * (1 + c), ang = Math.atan2(l2 * Math.sin(a) + l3 * Math.sin(m2), l1 + l2 * Math.cos(a) + l3 * Math.cos(m2)); d1.copy(v).normalize(); u.copy(F.pl).addScaledVector(d1, -F.pl.dot(d1)).normalize(); pp.copy(F.J[0]);
    for (let k = 0; k < 3; k++) { const w = k ? k > 1 ? ang - m2 : ang - a : ang, C = Math.cos(w), Q = Math.sin(w); dd.copy(d1).multiplyScalar(C).addScaledVector(u, Q); nn.copy(u).multiplyScalar(C).addScaledVector(d1, -Q); qx.copy(nn).cross(dd).normalize(); qy.copy(dd).cross(qx); qb.setFromRotationMatrix(mb.makeBasis(qx, qy, dd)); F.bones[k].position.copy(pp); F.bones[k].quaternion.copy(qb).multiply(F.rest[k]); pp.addScaledVector(dd, ln[k]); }
  }
  let W0 = 0, H0 = 0, q = 1; const less = () => { if (q > .55) { q -= .15; W0 = 0; } };
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (w === W0 && h === H0) return; W0 = w; H0 = h; R.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 1.75 : 1.4) * q); R.setSize(w, h, false); cam.aspect = w / h; };
  /* notes that fall on the lid towards their key */
  const COL = [new T.Color(0xff5a4e), new T.Color(0x2f8bff), new T.Color(0x18b26b)], off = new T.Color(0), MAXF = 160, bars = new T.InstancedMesh(new T.BoxGeometry(1, .004, 1), new T.MeshStandardMaterial({ roughness: .45 }), MAXF); bars.frustumCulled = false; bars.visible = false; bars.castShadow = false; for (let i = 0; i < MAXF; i++) bars.setColorAt(i, COL[0]); S.add(bars);
  let fall = false; const M = new T.Matrix4(), SPD = .19;
  const falling = t => { const L = song.all; let i = last(L, t) - 40, c = 0; for (i = Math.max(0, i); i < L.length && c < MAXF; i++) { const n = L[i]; if (n.s > t + 2.6) break; const z1 = -.185 - Math.max(0, n.s - t) * SPD, z0 = -.185 - Math.max(0, n.s + Math.max(.09, Math.min(n.e - n.s, 1.2)) - t) * SPD, len = z1 - z0; if (len < .002) continue; M.makeScale(black(n.n) ? .0105 : .017, 1, Math.max(.004, len - .003)); M.setPosition(kx(n.n), .139 + (black(n.n) ? .002 : 0), (z0 + z1) / 2); bars.setMatrixAt(c, M); bars.setColorAt(c, COL[n.h]); c++; } bars.count = c; bars.instanceMatrix.needsUpdate = true; bars.instanceColor.needsUpdate = true; };
  let mine = false, front = 0, frontTo = 0, zoom = 0; const ease = (a, b, dt, k) => mix(a, b, 1 - Math.exp(-dt * k));
  const draw = (t, dt = .016) => {
    size(); for (let n = 21; n < 109; n++) press[n] = ease(press[n], held[n], dt, held[n] ? 60 : 22); away = Math.abs(away - awayTo) < .004 ? awayTo : away + clamp(awayTo - away, -dt / 1.1, dt / 1.1);
    const X = pose(t, dt), tall = cam.aspect < 1, c = mine ? 0 : mode === 'live' ? clamp((lv[0].x + lv[1].x) / 2, -.2, .2) : clamp((X[0] + X[1]) / 2, -.25, .25); camX = camX === null ? c : ease(camX, c, dt, tall ? 1.6 : .7); front = ease(front, frontTo, dt, 4); zoom = ease(zoom, mine ? 1 : 0, dt, 3);
    for (let n = 21; n < 109; n++) { const L = song.K[n], q = L[last(L, t)], c = mine || mode === 'live' ? held[n] ? 3 : 0 : fall && q && t < q.e ? q.h + 1 : 0, o = keys[n]; if (o.userData.c !== c) { o.userData.c = c; const m = o.material; m.emissive.copy(c ? COL[c - 1] : off); m.emissiveIntensity = black(n) ? .8 : .55; m.color.setHex(black(n) ? 0x0b0b0c : c ? 0x9a9a9a : 0xf4f1ea); } }
    bars.visible = fall && !mine && mode === 'song'; if (bars.visible) falling(t);
    const w = tall ? mix(.455, .33, zoom) : .80, a = mix(1.12, .70, front), dist = w / 2 / Math.tan(cam.fov * Math.PI / 360) / Math.min(cam.aspect, 2.1), x = camX * (tall ? 1 : .5); cam.position.set(x, Math.sin(a) * dist, Math.cos(a) * dist - .04); cam.lookAt(x, 0, -.04); cam.setViewOffset(W0, H0, 0, -H0 * (tall ? .35 : .325), W0, H0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    sun.position.x = x - .45; sun.target.position.x = x; S.fog.near = dist + .25; S.fog.far = dist + 1; R.render(S, cam);
  };
  /* play it yourself */
  const ray = new T.Raycaster(), pt = new T.Vector2(); const pick = (x, y) => { const b = canvas.getBoundingClientRect(); pt.set((x - b.left) / b.width * 2 - 1, 1 - (y - b.top) / b.height * 2); ray.setFromCamera(pt, cam); const q = ray.intersectObjects(keys.filter(Boolean), false)[0]; if (q) { const n = q.object.userData.n; hard = clamp((q.point.z + .15) / (black(n) ? .10 : .15), 0, 1); return n; } return 0; }; let hard = .5;
  const where = n => { v.set(kx(n), black(n) ? .0125 : 0, black(n) ? -.062 : -.016).project(cam); return [(v.x + 1) / 2 * W0, (1 - v.y) / 2 * H0]; };
  const spot = (x, y, z) => { v.set(x, y, z).project(cam); return [(v.x + 1) / 2 * W0, (1 - v.y) / 2 * H0]; };
  wear('real');
  return { get hard() { return hard; }, load, use, lv, liveOn, liveOff, set mode(m) { mode = m; if (m !== 'live') lv.forEach(o => { o.n.fill(0); o.off = 1; o.idle = 9; }); }, get mode() { return mode; }, depth, draw, less, pose, wear, LOOKS, pick, where, spot, held, tips, hands, last, set mine(v) { mine = v; awayTo = v ? 1 : 0; held.fill(0); }, get mine() { return mine; }, set fall(v) { fall = v; }, get fall() { return fall; }, set front(v) { frontTo = v ? 1 : 0; }, get front() { return frontTo > 0; }, set away(v) { away = awayTo = v; }, get away() { return away; }, set show(v) { awayTo = v ? 0 : 1; }, get song() { return song; }, cam, S, R };
}
