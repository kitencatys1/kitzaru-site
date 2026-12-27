(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* the moving pictures: only the one you see is loaded and plays */
const wide = matchMedia('(min-width: 701px)'), roll = v => { if (!v || calm.matches) return; const u = wide.matches ? v.dataset.w : v.dataset.n; if (v.dataset.on !== u) { v.dataset.on = u; v.src = u; } v.play().catch(() => {}); };
const hd = $('#hd'), hero = $('#hero'), sls = $$('.sl'), ths = $$('.th'), big = $('.hero, .pl');
if (sls.length) {
  let at = 0, held = false; const ps = $('.ps');
  const show = n => { at = n; sls.forEach((s, k) => { s.classList.toggle('on', k === n); const v = $('video', s); if (k !== n) v.pause(); else if (!held) roll(v); }); ths.forEach((t, k) => t.setAttribute('aria-pressed', k === n)); const lt = sls[n].classList.contains('lt'); hero.classList.toggle('lt', lt); hd.classList.toggle('lt', lt); };
  const hold = on => { held = on; hero.classList.toggle('hold', on); ps.setAttribute('aria-label', on ? 'Play' : 'Pause'); $('use', ps).setAttribute('href', on ? '#i-play' : '#i-pause'); const v = $('video', sls[at]); if (on) v.pause(); else roll(v); };
  ths.forEach((t, n) => { t.onclick = () => show(n); $('i', t).addEventListener('animationend', () => show((at + 1) % sls.length)); }); ps.onclick = () => hold(!held);
  let sx = null; hero.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true }); hero.addEventListener('touchend', e => { const x = e.changedTouches[0].clientX - sx; if (Math.abs(x) > 60) show((at + (x < 0 ? 1 : 2)) % sls.length); }, { passive: true });
  if (calm.matches) hold(true); show(0);
} else roll($('.pl > video'));
if (big) {
  new IntersectionObserver(([e]) => { const v = $('.sl.on video, .pl > video'); if (!v || hero?.classList.contains('hold')) return; if (e.isIntersecting) roll(v); else v.pause(); }).observe(big);
  const bar = () => hd.classList.toggle('sol', scrollY > big.offsetHeight - 90); addEventListener('scroll', bar, { passive: true }); bar();
}

/* menu */
const menu = $('#menu'), mb = $('#mb'), setMenu = on => { menu.classList.toggle('on', on); mb.setAttribute('aria-expanded', on); (on ? $('#mx') : mb).focus({ preventScroll: true }); };
mb.onclick = () => setMenu(true); $('#mx').onclick = () => setMenu(false);
menu.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
$$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

/* cart: one copy of each game, prices in cents */
const shop = {
  'liminality-pools': { n: 'Liminality Pools', g: 'Horror', c: 399, i: 'liminality-pools' },
  'paper-sky': { n: 'Paper Sky', g: 'Rhythm', c: 499, i: 'paper-sky' },
  'hamsterydoo-2': { n: 'HamsteryDoo V2', g: 'Multiplayer', c: 699, i: 'hamsterydoo-2' }
};
const ct = $('#ct'), money = c => '$' + (c / 100).toFixed(2);
let cart = [];
try { const s = JSON.parse(localStorage.getItem('kitzaru-cart')); if (Array.isArray(s)) cart = s.filter((k, n) => Object.hasOwn(shop, k) && s.indexOf(k) === n); } catch {}
function showCart() {
  try { localStorage.setItem('kitzaru-cart', JSON.stringify(cart)); } catch {}
  $('#cn').textContent = cart.length; $('#cn').hidden = !cart.length;
  $('#cb').setAttribute('aria-label', cart.length ? `Cart, ${cart.length} ${cart.length > 1 ? 'games' : 'game'}` : 'Cart, empty');
  $$('.add').forEach(b => { const on = cart.includes(b.dataset.id); b.classList.toggle('in', on); $('span', b).textContent = on ? 'In your cart' : 'Add to cart'; b.setAttribute('aria-label', `${on ? 'In your cart' : 'Add to cart'}: ${shop[b.dataset.id].n}`); });
  $('#cl').innerHTML = cart.map(k => { const g = shop[k]; return `<li><img src="/img/t/${g.i}.webp" alt=""><div><b>${g.n}</b><span>${g.g}</span></div><b>${money(g.c)}</b><button class="ib" type="button" data-rm="${k}" aria-label="Remove ${g.n}"><svg class="i" aria-hidden="true"><use href="#i-trash"/></svg></button></li>`; }).join('');
  $('#sum').textContent = money(cart.reduce((t, k) => t + shop[k].c, 0)); $('#cm').textContent = '';
  $('#em').hidden = $('#cv').hidden = cart.length > 0; $('#tt').hidden = !cart.length;
}
const openCart = () => { $('#cm').textContent = ''; ct.showModal(); };
$$('.add').forEach(b => b.onclick = () => { if (!cart.includes(b.dataset.id)) { cart.push(b.dataset.id); showCart(); } openCart(); });
$('#cl').onclick = e => { const b = e.target.closest('[data-rm]'); if (b) { cart = cart.filter(k => k !== b.dataset.rm); showCart(); $('#cx').focus(); } };
$('#cb').onclick = openCart; $('#cx').onclick = () => ct.close();
$('#cv').onclick = () => { ct.close(); const g = $('#games'); if (g && location.pathname === '/') g.scrollIntoView(); else location.href = '/#games'; };
/* the server: accounts, orders and requests */
const ask = async (what, data) => { let r, j; try { r = await fetch('/api/' + what, data ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) } : undefined); j = await r.json(); } catch { throw new Error('No connection. Try again in a moment.'); } if (!r.ok) throw Object.assign(new Error(j.error || 'Something went wrong. Try again.'), { status: r.status }); return j; };
const busy = async (b, f) => { if (b.disabled) return; b.disabled = true; try { await f(); } finally { b.disabled = false; } };
let me = { user: null }, after = '', nextTo = '';
$('#co').onclick = e => busy(e.currentTarget, async () => {
  const say = t => { $('#cm').textContent = t; };
  if (!me.user && !me.off) { ct.close(); after = 'pay'; openAc('sign'); return; }
  say('One moment'); try { location.href = (await ask('checkout', { games: cart })).url; } catch (x) { say(x.message); if (x.status === 401) { me.user = null; ct.close(); after = 'pay'; openAc('log'); } }
});
showCart();
/* game pages link here with ?add=name */
const add = new URLSearchParams(location.search).get('add');
if (add && Object.hasOwn(shop, add)) { if (!cart.includes(add)) { cart.push(add); showCart(); } openCart(); }

/* account window */
const ac = $('#ac'), pn = $('#pn2'), pass = $('#a-pass'), am = $('#am');
function eye(show) { pass.type = show ? 'text' : 'password'; $('#ey').setAttribute('aria-label', show ? 'Hide password' : 'Show password'); $('#ey use').setAttribute('href', show ? '#i-shut' : '#i-eye'); }
let step = '';
function stage(s, say = '') { // '' = email and password, 'code' = type the code, 'new' = code and a new password
  step = s; pn.classList.toggle('st-code', s === 'code'); pn.classList.toggle('st-new', s === 'new'); if (!s) return; const c = $('#a-code'); c.value = ''; $('#a-name').required = false; pass.required = s === 'new';
  if (s === 'new') { pass.value = ''; pass.autocomplete = 'new-password'; } $('[for=a-pass]').textContent = s === 'new' ? 'New password' : 'Password'; $('#ac-t').textContent = s === 'new' ? 'New password' : 'Check your email'; $('#ab').textContent = s === 'new' ? 'Save and log in' : 'Continue'; $('#a-new').textContent = 'Go back'; am.textContent = say; c.focus();
}
function tab(t) {
  stage(''); pass.required = true; $('[for=a-pass]').textContent = 'Password'; $('#a-new').textContent = 'Forgot password?'; $('#a-new').hidden = t !== 'log' || !me.mail;
  const lg = t === 'log'; pn.classList.toggle('lgn', lg);
  $$('#tb button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t));
  $('#ab').textContent = lg ? 'Log in' : 'Create account'; $('#ac-t').innerHTML = lg ? 'Welcome back' : 'Join Kitzaru';
  $('#a-name').required = !lg; pass.autocomplete = lg ? 'current-password' : 'new-password'; am.textContent = '';
}
let by = null;
function openAc(t) { menu.classList.remove('on'); mb.setAttribute('aria-expanded', false); if (me.user) { if (by?.closest('.acts')) { drop($('#um').hidden); return; } location.href = nextTo || '/account'; return; } tab(t); if (!ac.open) ac.showModal(); }
$$('[data-ac]').forEach(b => b.addEventListener('click', () => { by = b; openAc(b.dataset.ac); by = null; }));
function drop(on) { const b = $('.sg'); $('#um').hidden = !on; b.setAttribute('aria-expanded', on); if (on) $('#um a').focus({ preventScroll: true }); }
document.addEventListener('click', e => { if (!$('#um').hidden && !e.target.closest('.acts, .um')) drop(false); }); $('#um').addEventListener('click', e => { if (e.target.closest('a')) drop(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#um').hidden) { drop(false); $('.sg').focus(); } });
$('#umo').onclick = async () => { try { await ask('logout', {}); } catch { } location.reload(); };
$$('#tb button').forEach(b => b.onclick = () => tab(b.dataset.t));
$('#ax').onclick = () => ac.close(); $('#ey').onclick = () => eye(pass.type === 'password');
[ac, ct].forEach(d => d.addEventListener('click', e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); } }));
ac.addEventListener('close', () => { pass.value = ''; eye(false); am.textContent = ''; });
$('#af').onsubmit = e => { e.preventDefault(); busy($('#ab'), async () => {
  const lg = pn.classList.contains('lgn'); am.textContent = 'One moment';
  const email = $('#a-mail').value; let r;
  try { r = await (step ? ask('verify', { email, code: $('#a-code').value, password: pass.value }) : ask(lg ? 'login' : 'signup', { name: $('#a-name').value, email, password: pass.value })); } catch (x) { am.textContent = x.message; return; }
  if (r.code) { $('#a-new').hidden = false; stage('code', `We sent a code to ${email}. Look in spam too.`); return; }
  pass.value = ''; if (after !== 'pay') { location.href = nextTo || '/account'; return; }
  after = ''; await load(); ac.close(); openCart(); if (cart.length) $('#co').click();
}); };
$('#a-new').onclick = e => { if (step) { tab(pn.classList.contains('lgn') ? 'log' : 'sign'); return; } const m = $('#a-mail'); if (!m.reportValidity()) return; busy(e.currentTarget, async () => { am.textContent = 'One moment'; try { await ask('forgot', { email: m.value }); stage('new', `If ${m.value} has an account, a code is on its way.`); } catch (x) { am.textContent = x.message; } }); };
$('#goo').onclick = () => { if (!me.google) { am.textContent = 'Google log in is not open yet.'; return; } location.href = '/api/google?next=' + encodeURIComponent(after === 'pay' ? '/?pay=1' : nextTo || '/account'); };
ac.addEventListener('close', () => { after = ''; });

/* request form */
$$('.kd button').forEach(b => b.onclick = () => $$('.kd button').forEach(x => x.setAttribute('aria-pressed', x === b)));
if ($('#fm')) $('#fm').onsubmit = e => { e.preventDefault(); const f = e.target, say = t => { $('.ms', f).textContent = t; }; busy($('[type=submit]', f), async () => { say('Sending'); try { await ask('request', { kind: $('.kd [aria-pressed=true]').textContent, title: $('#r-title').value, idea: $('#r-idea').value, email: $('#r-mail').value }); f.reset(); say('Sent. We will answer by email.'); } catch (x) { say(x.status === 503 ? 'Requests are not open yet. Nothing was sent.' : x.message); } }); };

/* who is here? */
async function load() {
  try { me = await ask('me'); } catch { me = { user: null, off: true }; }
  $$('[data-ac=log]').forEach(b => { b.hidden = !!me.user; });
  $$('[data-ac=sign]').forEach(b => { const t = [...b.childNodes].find(n => n.nodeType === 3); t.data = me.user ? 'Account' : 'Sign up'; });
  $('.sg').classList.toggle('who', !!me.user); if (me.user) { $('.sg').setAttribute('aria-expanded', false); $('#umn').textContent = me.user.username || 'You'; $('#ume').textContent = me.user.email || ''; }
  const mine = me.user?.games || []; if (cart.some(k => mine.includes(k))) { cart = cart.filter(k => !mine.includes(k)); showCart(); }
  $$('.add').forEach(b => { if (mine.includes(b.dataset.id)) { b.classList.add('own'); $('span', b).textContent = 'Download'; b.setAttribute('aria-label', 'Get ' + shop[b.dataset.id].n); b.onclick = () => { location.href = '/account'; }; } });
}
load().then(() => {
  const q = new URLSearchParams(location.search), a = q.get('account'); if (![...q.keys()].length) return; history.replaceState(null, '', location.pathname + location.hash);
  if (/^\/link\?c=[A-Z0-9-]{9}$/.test(q.get('next') || '')) nextTo = q.get('next');
  if (a) { openAc(a === 'log' ? 'log' : 'sign'); if (q.get('error') === 'google') am.textContent = 'Google log in did not work. Try again.'; }
  if (q.has('cart')) openCart(); if (q.has('pay') && cart.length) { openCart(); if (me.user) $('#co').click(); }
});
})();
