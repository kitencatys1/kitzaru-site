const g = document.getElementById('g'), b = document.getElementById('fs'), f = document.getElementById('f'), ask = g.requestFullscreen || g.webkitRequestFullscreen;
if (b && !ask) b.hidden = true; if (b) b.onclick = async () => { try { document.fullscreenElement ? await document.exitFullscreen() : await ask.call(g); } catch { b.hidden = true; } f.focus(); };
document.addEventListener('fullscreenchange', () => { if (b) b.hidden = !!document.fullscreenElement; }); f.addEventListener('load', () => f.focus());
