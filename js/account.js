(() => {
const $ = s => document.querySelector(s), G = { 'liminality-pools': ['Liminality Pools', 'liminality-pools-cover'], 'paper-sky': ['Paper Sky', 'paper-sky-scissors'], 'hamsterydoo-2': ['HamsteryDoo V2', 'hamsterydoo-2-cover'] };
const ask = async (what, data) => { const r = await fetch('/api/' + what, data ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : undefined), j = await r.json(); if (!r.ok) throw Object.assign(new Error(j.error), { status: r.status }); return j; };
const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; }, say = t => { $('#msg').textContent = t; };
const day = t => new Date(t * 1000).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
function game(g) {
  const [name, pic] = G[g.game], img = el('img'); img.src = `/img/${pic}.jpg`; img.alt = '';
  const copy = el('button', 'b grey', 'Copy key'); copy.type = 'button'; copy.onclick = async () => { try { await navigator.clipboard.writeText(g.key); copy.textContent = 'Copied'; } catch { copy.textContent = 'Select it and copy'; } setTimeout(() => { copy.textContent = 'Copy key'; }, 1800); };
  const dl = el('div', 'dl'); for (const [o, n] of [['win', 'Windows'], ['mac', 'Mac']]) if (g.files[o]) { const a = el('a', 'b ink', `Download for ${n}, ${Math.round(g.files[o] / 1e6)} MB`); a.href = `/api/download?game=${g.game}&os=${o}`; dl.append(a); }
  return el('article', 'lg', img, el('div', '', el('h3', '', name), el('div', 'key', el('code', '', g.key), copy), dl));
}
async function pcs(data) { const { computers } = await ask('computers', data); $('#pcs').hidden = !computers.length; $('#pcl').replaceChildren(...computers.map(p => { const b = el('button', 'b grey', 'Remove'); b.type = 'button'; b.onclick = () => { b.disabled = true; pcs({ id: p.id }).catch(x => say(x.message)); }; return el('li', '', el('div', '', p.name, ' ', el('span', '', `${G[p.game][0]}, last used ${day(p.seen)}`)), b); })); }
async function reqs(data) { const { requests } = await ask('requests', data); $('#req').hidden = false; $('#rql').replaceChildren(...(requests.length ? requests.map(q => { const b = el('button', 'b grey', q.done ? 'Not done' : 'Done'); b.type = 'button'; b.onclick = () => { b.disabled = true; reqs({ id: q.id, done: !q.done }).catch(x => say(x.message)); }; const m = el('a', '', q.email); m.href = 'mailto:' + q.email; return el('li', q.done ? 'off' : '', el('div', '', el('b', '', q.title), ' ', el('span', '', `${q.kind}, ${day(q.at)}, `), m), b, el('p', '', q.idea)); }) : [el('li', '', 'No requests yet.')])); }
$('#all').onclick = async () => { try { await ask('logout/all', {}); location.href = '/'; } catch (x) { say(x.message); scrollTo(0, 0); } };
$('#del').onclick = () => { $('#delf').hidden = false; $('#delm').focus(); }; $('#delx').onclick = () => { $('#delf').hidden = true; $('#delm').value = ''; $('#delmsg').textContent = ''; };
$('#delf').onsubmit = async e => { e.preventDefault(); const b = e.submitter; if (b) b.disabled = true; try { await ask('account/delete', { email: $('#delm').value }); location.href = '/'; } catch (x) { $('#delmsg').textContent = x.message; if (b) b.disabled = false; } };
$('#out').onclick = async () => { try { await ask('logout', {}); } catch { } location.href = '/'; };
(async () => {
  const id = new URLSearchParams(location.search).get('paid'); let thanks = '';
  if (id) { history.replaceState(null, '', '/account'); try { thanks = (await ask('paid', { id })).ok ? 'Thank you! Here is your game.' : 'Your payment is still on its way. Come back in a few minutes.'; if (thanks[0] === 'T') try { localStorage.removeItem('kitzaru-cart'); } catch { } } catch (x) { if (x.status !== 401) thanks = x.message; } }
  let d; try { d = await ask('library'); } catch (x) { if (x.status === 401) { location.replace('/?account=log'); return; } $('#who').textContent = x.message; return; }
  $('#who').textContent = `${d.name}, ${d.email}`; say(thanks); $('#lib').replaceChildren(...(d.games.length ? d.games.map(game) : [(() => { const a = el('a', 'b ink', 'View games'); a.href = '/#games'; return el('div', '', el('p', '', 'You have no games yet.'), el('p', ''), a); })()]));
  pcs().catch(() => { }); if (d.owner) reqs().catch(() => { });
})().catch(() => { $('#who').textContent = 'No connection. Try again in a moment.'; });
})();
