(() => {
const $ = s => document.querySelector(s), c = (new URLSearchParams(location.search).get('c') || '').toUpperCase().slice(0, 9), pics = { 'liminality-pools': 'liminality-pools', 'paper-sky': 'paper-sky', 'hamsterydoo-2': 'hamsterydoo-2' };
const ask = async (what, data) => { let r, j; try { r = await fetch('/api/' + what, data ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : undefined); j = await r.json(); } catch { throw new Error('No connection. Try again in a moment.'); } if (!r.ok) throw Object.assign(new Error(j.error), { status: r.status }); return j; };
const button = (cls, text, f) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'b ' + cls; b.textContent = text; b.onclick = async () => { b.disabled = true; try { await f(); } catch (x) { $('#msg').textContent = x.message; } b.disabled = false; }; return b; };
const again = '/?account=log&next=' + encodeURIComponent('/link?c=' + c), other = button('gr', 'Use another account', async () => { await ask('logout', {}); location.href = again; });
const fail = x => { if (x.status === 401) { location.replace(again); return; } $('#t').textContent = 'That did not work'; $('#who').textContent = x.message; };
(async () => {
  const d = await ask('link?c=' + encodeURIComponent(c)), who = `You are logged in as ${d.email}.`; $('#pic').src = `/img/h/${pics[d.game]}.webp`; $('#pic').hidden = false;
  if (!d.owns) { $('#t').textContent = `Get ${d.name}`; $('#who').textContent = `This account does not have ${d.name} yet. ${who}`; $('#bt').append(button('yel', `Buy it for $${(d.price / 100).toFixed(2)}`, () => { location.href = '/?add=' + d.game; }), other); return; }
  $('#t').textContent = `Open ${d.name}`; $('#who').textContent = `On this computer: ${d.computer}. ${who}`; $('#cod').hidden = false; $('#cod b').textContent = c;
  const yes = button('yel', 'Yes, open it', async () => { await ask('link', { c }); $('#t').textContent = 'You can play now'; $('#who').textContent = `Go back to ${d.name}. You can close this page.`; $('#cod').hidden = true; $('#bt').replaceChildren(); $('#msg').textContent = ''; }); $('#bt').append(yes, other);
})().catch(fail);
})();
