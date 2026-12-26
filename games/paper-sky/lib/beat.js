// Finds the beats of a song, also when the song speeds up or slows down: spectral flux, the tempo of every second
// (autocorrelation of a few seconds around it, joined into one path), then dynamic-programming beat tracking along that path.
// Returns times in seconds: a = where the loop starts (first bar), len = loop length, b = beats from a.
export function findBeats(buf) {
  const sr0 = buf.sampleRate, f = Math.max(1, Math.round(sr0 / 11025)), sr = sr0 / f, n = Math.floor(Math.min(buf.length, sr0 * 420) / f), x = new Float32Array(n);
  for (let c = 0; c < Math.min(2, buf.numberOfChannels); c++) { const d = buf.getChannelData(c); for (let i = 0; i < n; i++) { let s = 0; for (let j = 0; j < f; j++) s += d[i * f + j]; x[i] += s / f } }
  const N = 512, H = 128, F = Math.floor((n - N) / H), o = new Float32Array(F), low = new Float32Array(F), win = Float32Array.from({ length: N }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * i / N));
  const re = new Float32Array(N), im = new Float32Array(N), rev = new Uint16Array(N); for (let i = 0; i < N; i++) rev[i] = parseInt(i.toString(2).padStart(9, '0').split('').reverse().join(''), 2);
  const cs = Float32Array.from({ length: N / 2 }, (_, i) => Math.cos(2 * Math.PI * i / N)), sn = Float32Array.from({ length: N / 2 }, (_, i) => Math.sin(2 * Math.PI * i / N)), prev = new Float32Array(N / 2);
  for (let t = 0; t < F; t++) {
    for (let i = 0; i < N; i++) { re[rev[i]] = x[t * H + i] * win[i]; im[i] = 0 }
    for (let s = 2; s <= N; s <<= 1) for (let i = 0, h = s / 2, q = N / s; i < N; i += s) for (let j = 0; j < h; j++) { const a = i + j, b = a + h, c = cs[j * q], d = sn[j * q], tr = re[b] * c + im[b] * d, ti = im[b] * c - re[b] * d; re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti }
    for (let i = 1; i < N / 2; i++) { const m = Math.log1p(60 * Math.hypot(re[i], im[i])), d = m - prev[i]; prev[i] = m; if (d > 0 && t) { o[t] += d; if (i < 8) low[t] += d } }
  }
  const fps = sr / H, W = Math.round(fps * .4), y = new Float32Array(F); let sum = 0, sd = 0;
  for (let t = -W; t < F; t++) { if (t + W < F) sum += o[t + W]; if (t - W - 1 >= 0) sum -= o[t - W - 1]; if (t >= 0) y[t] = Math.max(0, o[t] - sum / (2 * W + 1)) }
  for (const v of y) sd += v * v; sd = Math.sqrt(sd / F) || 1; for (let t = 0; t < F; t++) y[t] /= sd;
  const ac = l => { const a = Math.floor(l), k = l - a; let s = 0; for (let t = 0; t + a + 1 < F; t++) s += y[t] * (y[t + a] * (1 - k) + y[t + a + 1] * k); return s / (F - a) };
  const base = l => Math.exp(-.5 * (Math.log2(l / fps / .53) / .75) ** 2);
  /* tempo path. Every second: how well does each beat length fit the 7 seconds around it */
  const LO = .345, HI = .84, NB = 90, lag = Float32Array.from({ length: NB }, (_, i) => LO * (HI / LO) ** (i / (NB - 1)) * fps), hop = Math.round(fps * .75), half = Math.round(fps * 3.5), M = Math.max(1, Math.ceil(F / hop)), sc = [];
  for (let m = 0; m < M; m++) {
    const c = m * hop, a = Math.max(0, c - half), z = Math.min(F, c + half), v = new Float32Array(NB), maxL = Math.ceil(HI * fps * 4) + 2, w = new Float32Array(z - a); let en = 1e-6; for (let t = a; t < z; t++) { w[t - a] = Math.min(4, y[t]) * (.5 + .5 * Math.cos(Math.PI * (t - c) / half)); en += w[t - a] ** 2 }
    const A = new Float32Array(maxL + 1); for (let l = Math.floor(LO * fps / 2) - 1; l <= maxL; l++) { let q = 0; for (let i = 0; i + l < w.length; i++) q += w[i] * w[i + l]; A[l] = q / en }
    const at = l => { const i = Math.floor(l), k = l - i; return Math.max(A[i] * (1 - k) + A[i + 1] * k, .8 * A[i], .8 * A[i + 1]) };
    for (let i = 0; i < NB; i++) v[i] = (at(lag[i]) + .6 * at(lag[i] * 2) + .35 * at(lag[i] * 4) + .25 * at(lag[i] / 2)) * base(lag[i]); sc.push(v);
  }
  const best = [], bk = []; for (let m = 0; m < M; m++) { const b = new Float32Array(NB), k = new Int16Array(NB); if (!m) b.set(sc[0]); else { let top = 0; for (let j = 1; j < NB; j++) if (best[m - 1][j] > best[m - 1][top]) top = j; for (let i = 0; i < NB; i++) { let v = best[m - 1][top] - .8, w = top; for (let j = Math.max(0, i - 14); j <= Math.min(NB - 1, i + 14); j++) { const q = best[m - 1][j] - .035 * Math.abs(i - j); if (q > v) { v = q; w = j } } b[i] = v + sc[m][i]; k[i] = w } } best.push(b); bk.push(k) }
  const path = new Float32Array(M); { let i = 0; for (let j = 1; j < NB; j++) if (best[M - 1][j] > best[M - 1][i]) i = j; for (let m = M - 1; m >= 0; m--) { path[m] = lag[i]; i = bk[m][i] } }
  /* a stretch that keeps its tempo gets one exact beat length, measured over the whole stretch */
  for (let m = 0; m < M;) { let z = m + 1, lo = path[m], hi = path[m]; while (z < M) { const l = Math.min(lo, path[z]), h = Math.max(hi, path[z]); if (h / l > 1.025) break; lo = l; hi = h; z++ } if (z - m > 13) { const A = m * hop, Z = Math.min(F, z * hop); let v = -1, w = lo; for (let l = lo * .99; l <= hi * 1.01; l += .04) { let q = 0; for (const k of [1, 2, 4, 8, 16]) { const L = l * k, i = Math.floor(L), f = L - i; let c = 0; for (let t = A; t + i + 1 < Z; t++) c += y[t] * (y[t + i] * (1 - f) + y[t + i + 1] * f); q += c / Math.max(1, Z - A - i) } if (q > v) { v = q; w = l } } path.fill(w, m, z) } m = z }
  const per = t => { const q = Math.min(M - 1.001, Math.max(0, t / hop)), i = Math.floor(q), a = path[i], b = path[Math.min(M - 1, i + 1)]; return Math.abs(Math.log2(a / b)) > .12 ? (q - i < .5 ? a : b) : a + (b - a) * (q - i) };
  const track = (per, tight) => {
    const S = new Float32Array(F), from = new Int32Array(F).fill(-1);
    for (let t = 0; t < F; t++) { const P = per(t), T = tight(t); let b = 0, w = -1; for (let q = Math.max(0, t - Math.round(P * 1.6)); q <= t - Math.round(P * .6); q++) { const e = Math.log2((t - q) / P), v = S[q] - T * e * e; if (v > b) { b = v; w = q } } S[t] = y[t] + b; from[t] = w }
    let e = F - 1; for (let t = Math.max(0, F - Math.round(per(F - 1) * 1.5)); t < F; t++) if (S[t] > S[e]) e = t;
    const B = []; while (e >= 0) { B.unshift(e); e = from[e] } return B;
  };
  /* one tempo for the whole song is the safest answer, as long as it stays on the beat everywhere */
  let P0 = 0, bs = -1; for (let l = fps * .3; l < fps; l += .25) { const s = (ac(l) + .5 * ac(l * 2) + .25 * ac(l * 4)) * Math.exp(-.5 * (Math.log2(l / fps / .5) / .7) ** 2); if (s > bs) { bs = s; P0 = l } }
  while (P0 / fps < .4) P0 *= 2; while (P0 / fps > .81) P0 /= 2;
  const one = track(() => P0, () => 160), many = track(per, t => { const i = Math.round(t / hop); for (let j = Math.max(1, i - 3); j <= Math.min(M - 1, i + 3); j++) if (Math.abs(Math.log2(path[j] / path[j - 1])) > .1) return 60; return 300 }), part = Math.round(fps * 10), on = (B, a) => { let s = 0, n = 0; for (const t of B) if (t >= a && t < a + part) { s += Math.max(y[t - 1] || 0, y[t], y[t + 1] || 0); n++ } return n > 3 ? s / n : 0 };
  let lost = 0, parts = 0, off = 0; for (let a = 0; a + part <= F; a += part) { const A = on(one, a), Z = on(many, a); parts++; if (A < Z * .72) lost++ }
  for (const v of path) { const k = Math.abs(Math.log2(v / P0)); if (Math.min(k, Math.abs(k - 1)) > .05) off++ }
  const B0 = off > M * .12 || lost > Math.max(1, parts * .13) && off > M * .04 ? many : one;
  /* a beat is placed by its neighbours too, but only by as many as really keep the same tempo */
  const raw = B0; let B = raw.map((_, i) => { for (const r of [6, 4, 2]) { const a = Math.max(0, i - r), z = Math.min(raw.length - 1, i + r); let sx = 0, sy = 0, xx = 0, xy = 0, c = 0; for (let j = a; j <= z; j++) { sx += j; sy += raw[j]; xx += j * j; xy += j * raw[j]; c++ } const m = (c * xy - sx * sy) / (c * xx - sx * sx), q = (sy - m * sx) / c; let worst = 0; for (let j = a; j <= z; j++) worst = Math.max(worst, Math.abs(raw[j] - q - m * j)); if (worst < fps * .03) return q + m * i } return raw[i] }).map(v => v * H / sr + N / 2 / sr);
  let ph = 0, top = -1; for (let p = 0; p < 4; p++) { let s = 0; for (let i = p; i < raw.length; i += 4) for (let d = -2; d <= 2; d++) s += low[raw[i] + d] || 0; if (s > top) { top = s; ph = p } }
  B = B.slice(ph); const bars = Math.floor((B.length - 1) / 4) * 4;
  return { a: B[0], len: B[bars] - B[0], b: B.slice(0, bars).map(v => +(v - B[0]).toFixed(4)) };
}
