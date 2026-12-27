/* a game page: the demo player and the big pictures */
(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], d = document;
const M = $('#dm'), pr = $('.pr1'), fr = $('#dm iframe'), fz = $('#dm .fz'); let tm = 0, from = null;
const full = () => d.fullscreenElement || d.webkitFullscreenElement;
function show() { clearTimeout(tm); if (!M.classList.contains('on') || pr.classList.contains('off')) return; pr.classList.add('off'); fr.src = fr.dataset.u; fr.focus(); }
function open(b) {
  from = b; const s = b.dataset; clearTimeout(tm); fr.removeAttribute('src'); fr.dataset.u = s.url; pr.classList.remove('off', 'go'); void pr.offsetWidth;
  $('.pr1 .ic').style.color = s.gc; const n = $('.pr1 .gn'); n.style.color = s.gc; n.textContent = s.name; pr.classList.add('go'); M.classList.add('on'); $('.pl > video')?.pause();
  scrollTo(0, 0); $('#dm .xx').focus({ preventScroll: true }); tm = setTimeout(show, 4200);
}
function shut() { clearTimeout(tm); if (full()) (d.exitFullscreen || d.webkitExitFullscreen).call(d); M.classList.remove('on'); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) $('.pl > video')?.play().catch(() => {}); fr.src = 'about:blank'; fr.removeAttribute('src'); from?.focus({ preventScroll: true }); }
$$('[data-demo]').forEach(b => b.onclick = () => open(b)); pr.onclick = show; $('#dm .xx').onclick = shut;
if (!(d.fullscreenEnabled || d.webkitFullscreenEnabled)) fz.style.display = 'none';
fz.onclick = () => full() ? (d.exitFullscreen || d.webkitExitFullscreen).call(d) : (M.requestFullscreen || M.webkitRequestFullscreen).call(M);
['fullscreenchange', 'webkitfullscreenchange'].forEach(e => d.addEventListener(e, () => { const on = !!full(); fz.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen'); fz.querySelectorAll('path').forEach(p => p.setAttribute('d', on ? 'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5' : 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5')); }));
if (location.hash === '#play') { history.replaceState(null, '', location.pathname + location.search); open($('.pb')); }

const L = $('#lb'), im = $('#lb img'), a = $$('.sh img'); let n = 0;
const at = k => { n = (k + a.length) % a.length; im.src = a[n].src; im.alt = a[n].alt; };
a.forEach((p, k) => p.parentNode.onclick = () => { at(k); L.showModal(); });
$('#lb .x').onclick = () => L.close(); $('#lb .lp').onclick = () => at(n - 1); $('#lb .ln2').onclick = () => at(n + 1);
L.onclick = e => { if (e.target === L) L.close(); };
L.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') at(n - 1); if (e.key === 'ArrowRight') at(n + 1); });
let sx = null; L.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true }); L.addEventListener('touchend', e => { const x = e.changedTouches[0].clientX - sx; if (Math.abs(x) > 50) at(n + (x < 0 ? 1 : -1)); }, { passive: true });
})();
