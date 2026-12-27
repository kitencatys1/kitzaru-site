/* on a game page: someone who has the game gets the download, not the cart */
fetch('/api/me').then(r => r.json()).then(({ user }) => document.querySelectorAll('a[href*="?add="]').forEach(a => {
  if (!user?.games?.includes(a.href.split('?add=')[1])) return;
  a.href = '/account'; const t = [...a.childNodes].filter(n => n.nodeType === 3 && n.data.trim()).pop() || a.querySelector('span'); if (t) t.textContent = 'Download'; a.setAttribute('aria-label', 'Download');
})).catch(() => { });
