import { piano } from './piano.js';
import { $, SONGS, Sound, Player, flip, menu } from './core.js';
menu(); const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, hero = $('hero'), sb = $('snd');
const snd = new Sound(() => { sb.classList.toggle('mute', !snd.on); sb.setAttribute('aria-label', snd.on ? 'Turn sound off' : 'Turn sound on'); });
sb.onclick = () => { if (snd.on) { snd.want = false; snd.level(.05); snd.change(); } else { snd.want = true; snd.wake(); } };
// browsers only let sound start after the first click, tap or key
for (const k of ['click', 'keydown', 'touchend']) addEventListener(k, e => { if (snd.want && !snd.on && !e.target.closest?.('#snd')) snd.wake(); }, { passive: true });
import('./keyboard.js').then(m => m.keyboard($('kc'))).catch(e => console.error(e));
const P = window.P = await piano($('c')), pl = window.K = new Player(P, hero, snd, calm); let at = 0, mv = 0; const sg = $('sg'), pt = $('pt'); sg.append(...SONGS.map((s, i) => new Option(s.name, i)));
async function pick(n, go, m = 0) { at = n % SONGS.length; mv = m; const s = SONGS[at]; sg.value = at; $('by').textContent = s.by; pt.hidden = !s.parts; if (s.parts) { if (pt.dataset.of !== s.name) { pt.replaceChildren(...s.parts.map((p, i) => new Option(p[0], i))); pt.dataset.of = s.name; } pt.value = m; } pl.ready = false; const f = s.parts ? s.parts[m][1] : s.file; await P.load('p/' + f + '.bin'); pl.put(P.song, go); }
const next = () => { const s = SONGS[at]; return s.parts && mv + 1 < s.parts.length ? pick(at, true, mv + 1) : pick(at + 1, true); };
sg.onchange = () => { pick(+sg.value, true); sg.blur(); }; pt.onchange = () => { pick(at, true, +pt.value); pt.blur(); }; $('nx').onclick = next; pl.onEnd = next; flip('tfa', false, v => { P.fall = v; }); flip('tvi', false, v => { P.front = v; });
await pick(0); if (calm) { pl.clock = 9.1; P.away = 0; } pl.start(); snd.wake(); window.ok = 1;
