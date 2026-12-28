/* the sound of the piano, the knobs and the player, for the home page and the studio */
export const $ = id => document.getElementById(id), mmss = t => `${t / 60 | 0}:${String(t % 60 | 0).padStart(2, '0')}`;
export const SONGS = [{ name: 'Fantaisie-Impromptu', by: 'Chopin', file: 'fantaisie-impromptu' }, { name: 'Moonlight Sonata', by: 'Beethoven', parts: [['1. Adagio sostenuto', 'moonlight-1'], ['2. Allegretto', 'moonlight-2'], ['3. Presto agitato', 'moonlight-3']] }, { name: 'La Campanella', by: 'Liszt', file: 'la-campanella' }, { name: 'Flight of the Bumblebee', by: 'Rimsky-Korsakov, Rachmaninoff', file: 'bumblebee' }, { name: 'Hungarian Rhapsody No. 2', by: 'Liszt', file: 'hungarian-rhapsody-2' }];
const HAVE = []; for (let n = 27; n <= 105; n += 3) HAVE.push(n);

export class Sound {
  constructor(change) { this.change = change; this.ac = null; this.bufs = {}; this.live = new Set(); this.want = true; this.vol = .3; this.echo = .25; this.loading = null; }
  open() {
    if (this.ac) return; const C = window.AudioContext || window.webkitAudioContext; try { this.ac = new C({ sampleRate: 32000, latencyHint: 'interactive' }); } catch { this.ac = new C(); } const ac = this.ac;
    this.main = ac.createGain(); this.main.gain.value = 0; const cp = ac.createDynamicsCompressor(); cp.threshold.value = -10; cp.ratio.value = 4; this.main.connect(cp).connect(ac.destination);
    // the echo is a hall: many quiet copies of the sound itself
    this.wet = ac.createGain(); const cv = ac.createConvolver(), T = 2.6 * ac.sampleRate | 0, ir = ac.createBuffer(2, T, ac.sampleRate); let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647 * 2 - 1; for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let y = 0; for (let i = 0; i < T; i++) { const u = i / T; y += (rnd() - y) * (.55 - .42 * u); d[i] = y * Math.pow(1 - u, 3.2) * Math.min(1, i / 300); } } cv.buffer = ir; this.wet.connect(cv).connect(this.main);
    this.pans = [-.35, 0, .35].map(v => { const g = ac.createGain(); if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = v; g.connect(p); p.connect(this.main); p.connect(this.wet); } else { g.connect(this.main); g.connect(this.wet); } return g; });
    this.loading = Promise.all(HAVE.flatMap(n => ['a', 'b'].map(async l => { const d = await (await fetch(`s/${l}${n}.mp3`)).arrayBuffer(); this.bufs[l + n] = await new Promise((ok, no) => ac.decodeAudioData(d, ok, no)); }))).then(() => { this.loading = null; });
    this.setEcho(this.echo); ac.onstatechange = () => this.change?.();
  }
  get on() { return !!this.ac && this.ac.state === 'running' && this.want; }
  strike(n, vel, when, len) {
    const b = HAVE.reduce((a, c) => Math.abs(c - n) < Math.abs(a - n) ? c : a), hard = vel > 62, buf = this.bufs[(hard ? 'b' : 'a') + b]; if (!buf) return null; const ac = this.ac, t = Math.max(ac.currentTime, when ?? 0);
    const src = ac.createBufferSource(), g = ac.createGain(); src.buffer = buf; src.playbackRate.value = Math.pow(2, (n - b) / 12); g.gain.value = Math.pow(vel / (hard ? 96 : 50), 1.6) * (hard ? 1 : .62); let o1 = src; if (vel < 60) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = .3; f.frequency.value = 1000 * Math.pow(2, vel / 18); src.connect(f); o1 = f; } /* a light touch is soft and round, a hard one is loud and bright */ o1.connect(g).connect(this.pans[n < 52 ? 0 : n < 72 ? 1 : 2]); src.start(t); const o = { src, g }; this.live.add(o); src.onended = () => { this.live.delete(o); g.disconnect(); }; if (len) this.letGo(o, t + len); return o;
  }
  letGo(o, when) { const w = Math.max(this.ac.currentTime, when ?? 0); o.g.gain.setTargetAtTime(0, w, .09); try { o.src.stop(w + .7); } catch { } }
  hush() { if (!this.ac) return; const t = this.ac.currentTime; for (const o of this.live) { o.g.gain.cancelScheduledValues(0); o.g.gain.setTargetAtTime(0, t, .05); try { o.src.stop(t + .4); } catch { } } }
  level(t = .15) { if (this.ac) this.main.gain.setTargetAtTime(this.want ? this.vol * this.vol * 2.6 : 0, this.ac.currentTime, t); }
  setEcho(v) { this.echo = v; if (this.ac) this.wet.gain.value = v * .9; }
  async wake() { this.open(); if (this.ac.state !== 'running') { try { await this.ac.resume(); } catch { } this.level(.9); } else this.level(); this.change?.(); }
}

/* a knob: drag it, use the arrow keys, double click goes back */
export function dial(id, lo, hi, val, step, text, set) {
  const el = $(id), b = el.querySelector('b'), name = b.textContent, first = val; let tm, raw, x, y;
  const paint = say => { el.style.setProperty('--a', -135 + 270 * (val - lo) / (hi - lo) + 'deg'); el.setAttribute('aria-valuemin', lo); el.setAttribute('aria-valuemax', hi); el.setAttribute('aria-valuenow', +val.toFixed(2)); el.setAttribute('aria-valuetext', text(val)); if (say) { b.textContent = text(val); clearTimeout(tm); tm = setTimeout(() => { b.textContent = name; }, 900); } };
  const go = v => { val = Math.round(Math.max(lo, Math.min(hi, v)) / step) * step; set(val); paint(true); };
  el.onpointerdown = e => { el.setPointerCapture(e.pointerId); raw = val; x = e.clientX; y = e.clientY; }; el.onpointermove = e => { if (!el.hasPointerCapture(e.pointerId)) return; raw = Math.max(lo, Math.min(hi, raw + ((e.clientX - x) - (e.clientY - y)) / 150 * (hi - lo))); x = e.clientX; y = e.clientY; go(raw); }; el.ondblclick = () => go(first);
  el.onkeydown = e => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); go(val + d * (hi - lo) / 20); } }; set(val); paint(false);
}
export const flip = (id, now, set) => { const b = $(id); let v = now; const put = n => { v = n; b.setAttribute('aria-pressed', v); set(v); }; b.addEventListener('click', () => put(!v)); b.setAttribute('aria-pressed', v); return put; };

/* plays a song: the clock, the sound, the time line and the picture */
export class Player {
  constructor(P, hero, snd, calm) {
    Object.assign(this, { P, hero, snd, clock: 0, next: 0, run: !calm, speed: 1, sustain: true, drag: false, ready: false, seen: true, prev: 0, slow: 0, shown: -1, ky: 0, ks: 0 }); this.tl = $('tl'); this.pp = $('pp');
    dial('dsp', .25, 2, 1, .05, v => v.toFixed(2).replace(/0$/, '') + 'x', v => { this.speed = v; if (this.ready) this.rewind(); }); const pct = v => Math.round(v * 100) + '%';
    dial('dvo', 0, 1, snd.vol, .01, pct, v => { snd.vol = v; if (v > 0) snd.want = true; snd.level(); snd.change?.(); }); dial('dec', 0, 1, snd.echo, .01, pct, v => snd.setEcho(v));
    flip('sus', true, v => { this.sustain = v; this.onSustain?.(v); });
    this.pp.onclick = () => this.play(!this.run); const at = e => { const b = this.tl.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) * (P.song?.end || 0); };
    this.tl.onpointerdown = e => { if (!this.ready) return; this.tl.setPointerCapture(e.pointerId); this.drag = true; this.jump(at(e)); }; this.tl.onpointermove = e => { if (this.drag) this.jump(at(e)); }; this.tl.onpointerup = this.tl.onpointercancel = () => { this.drag = false; };
    this.tl.onkeydown = e => { const d = { ArrowRight: 5, ArrowLeft: -5 }[e.key]; if (d && this.ready) { e.preventDefault(); this.jump(this.clock + d); } };
    new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; }).observe(hero); this.paint();
    document.addEventListener('visibilitychange', () => { if (!snd.ac) return; if (document.hidden) snd.ac.suspend(); else if (snd.want) snd.ac.resume(); });
  }
  paint() { this.pp.classList.toggle('pz', !this.run); this.pp.setAttribute('aria-label', this.run ? 'Pause' : 'Play'); this.onRun?.(this.run); }
  rewind() { this.next = 0; const L = this.P.song.all; while (this.next < L.length && L[this.next].t < this.clock) this.next++; }
  jump(t) { this.clock = Math.max(0, Math.min(this.P.song.end - .2, t)); this.snd.hush(); this.rewind(); this.time(true); }
  play(v) { if (v && !this.ready) return; this.run = v; if (!v) this.snd.hush(); else { this.rewind(); if (this.snd.want) this.snd.wake(); } this.paint(); }
  put(song, go) { this.snd.hush(); this.clock = 0; this.next = 0; this.ready = !!song; if (go !== undefined) this.run = go; this.paint(); this.time(true); }
  time(f) { if (!this.ready) { this.tl.style.setProperty('--p', 0); $('t0').textContent = $('t1').textContent = '0:00'; return; } const e = this.P.song.end, k = Math.round(this.clock * 10); if (k === this.shown && !f) return; this.shown = k; this.tl.style.setProperty('--p', Math.min(1, this.clock / e)); if (k % 10 === 0 || f) { $('t0').textContent = mmss(this.clock); $('t1').textContent = mmss(e); this.tl.setAttribute('aria-valuemax', e | 0); this.tl.setAttribute('aria-valuenow', this.clock | 0); this.tl.setAttribute('aria-valuetext', mmss(this.clock)); } }
  // the knobs sit on the black board behind the keys
  place() { const P = this.P, a = P.spot(0, .1355, -.2)[1], b = P.spot(0, .0065, -.158)[1], s = Math.round(Math.max(38, Math.min(84, (b - a) * .60))), y = Math.round(a + (b - a) * .43); if (y !== this.ky || s !== this.ks) { this.ky = y; this.ks = s; this.hero.style.setProperty('--ky', y + 'px'); this.hero.style.setProperty('--ks', s + 'px'); } }
  frame = now => {
    requestAnimationFrame(this.frame); const dt = Math.min(.1, (now - this.prev) / 1000), { P, snd } = this; this.prev = now;
    if (this.ready && this.run && !this.drag) {
      this.clock += dt * this.speed; const L = P.song.all, c = this.clock;
      if (snd.on && !snd.loading) { const t = snd.ac.currentTime; while (this.next < L.length && L[this.next].t < c + .13 * this.speed) { const q = L[this.next++]; if (q.t > c - .06) snd.strike(q.n, q.v, t + Math.max(0, (q.t - c) / this.speed) + .012, (this.sustain ? q.r : Math.max(.09, q.e - q.t)) / this.speed); } } else while (this.next < L.length && L[this.next].t < c) this.next++;
      if (c > P.song.end) this.onEnd?.();
    }
    this.time(); if (this.seen) { P.draw(this.clock, dt); this.place(); this.onDraw?.(); this.slow = dt > .024 ? this.slow + 1 : Math.max(0, this.slow - 1); if (this.slow > 30) { this.slow = 0; P.less(); } }
  };
  start() { this.P.draw(this.clock); this.P.R.domElement.classList.add('on'); this.place(); $('kn').classList.add('on'); this.prev = performance.now(); requestAnimationFrame(this.frame); }
}
/* the three lines at the top */
export function menu() { const m = $('menu'), b = $('mb'), set = v => { m.classList.toggle('on', v); b.setAttribute('aria-expanded', v); b.setAttribute('aria-label', v ? 'Close menu' : 'Open menu'); document.documentElement.style.overflow = v ? 'hidden' : ''; m.inert = !v; }; b.onclick = () => set(!m.classList.contains('on')); m.onclick = e => { if (e.target === m || e.target.closest('a')) set(false); }; addEventListener('keydown', e => { if (e.key === 'Escape') set(false); }); m.inert = true; const h = $('hd'), hero = $('hero'), f = () => h.classList.toggle('sol', !hero || scrollY > hero.offsetHeight - 80); addEventListener('scroll', f, { passive: true }); f(); }
