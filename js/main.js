(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* the page scrolls normally; the clouds only slide apart a little as they pass */
const hero = $('#hero'), hl = $('.l', hero), hr = $('.r', hero), rq = $('#request'), ql = $('.l', rq), qr = $('.r', rq), hd = $('#hd');
let due = false;
function draw() {
  due = false; const y = scrollY, vh = innerHeight, H = hero.offsetHeight;
  hd.classList.toggle('solid', y > 24);
  if (calm.matches) return;
  if (y < H) { const x = y / H * 24; hl.style.transform = `translate3d(${-x}vw,0,0)`; hr.style.transform = `translate3d(${x}vw,0,0)`; }
  const b = rq.getBoundingClientRect();
  if (b.top < vh && b.bottom > 0) { const x = Math.max(0, Math.min(1, (b.bottom - vh) / (vh * .9))) * 20; ql.style.transform = `translate3d(${-x}vw,0,0)`; qr.style.transform = `translate3d(${x}vw,0,0)`; }
}
const kick = () => { if (!due) { due = true; requestAnimationFrame(draw); } };
addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick); draw();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
$$('.up').forEach(e => io.observe(e));

/* menu */
const menu = $('#menu'), mb = $('#mb'), setMenu = on => { menu.classList.toggle('on', on); mb.setAttribute('aria-expanded', on); (on ? $('#mx') : mb).focus({ preventScroll: true }); };
mb.onclick = () => setMenu(true); $('#mx').onclick = () => setMenu(false);
menu.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
$$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

/* cart: one copy of each game, prices in cents */
const shop = {
  'liminality-pools': { n: 'Liminality Pools', g: 'Horror', c: 399, i: 'liminality-pools-cover' },
  'paper-sky': { n: 'Paper Sky', g: 'Rhythm', c: 499, i: 'paper-sky-scissors' },
  'hamsterydoo-2': { n: 'HamsteryDoo V2', g: 'Multiplayer', c: 699, i: 'hamsterydoo-2-cover' }
};
const ct = $('#ct'), money = c => '$' + (c / 100).toFixed(2);
let cart = [];
try { const s = JSON.parse(localStorage.getItem('kitzaru-cart')); if (Array.isArray(s)) cart = s.filter((k, n) => Object.hasOwn(shop, k) && s.indexOf(k) === n); } catch {}
function showCart() {
  try { localStorage.setItem('kitzaru-cart', JSON.stringify(cart)); } catch {}
  $('#cn').textContent = cart.length; $('#cn').hidden = !cart.length;
  $('#cb').setAttribute('aria-label', cart.length ? `Cart, ${cart.length} ${cart.length > 1 ? 'games' : 'game'}` : 'Cart, empty');
  $$('.add').forEach(b => { const on = cart.includes(b.dataset.id); b.classList.toggle('in', on); $('span', b).textContent = on ? 'In your cart' : 'Add to cart'; b.setAttribute('aria-label', `${on ? 'In your cart' : 'Add to cart'}: ${shop[b.dataset.id].n}`); });
  $('#cl').innerHTML = cart.map(k => { const g = shop[k]; return `<li><img src="img/${g.i}.jpg" alt=""><div><b>${g.n}</b><span>${g.g}</span></div><b>${money(g.c)}</b><button class="ib" type="button" data-rm="${k}" aria-label="Remove ${g.n}"><svg class="i" aria-hidden="true"><use href="#i-trash"/></svg></button></li>`; }).join('');
  $('#sum').textContent = money(cart.reduce((t, k) => t + shop[k].c, 0)); $('#cm').textContent = '';
  $('#em').hidden = $('#cv').hidden = cart.length > 0; $('#tt').hidden = !cart.length;
}
const openCart = () => { $('#cm').textContent = ''; ct.showModal(); };
$$('.add').forEach(b => b.onclick = () => { if (!cart.includes(b.dataset.id)) { cart.push(b.dataset.id); showCart(); } openCart(); });
$('#cl').onclick = e => { const b = e.target.closest('[data-rm]'); if (b) { cart = cart.filter(k => k !== b.dataset.rm); showCart(); $('#cx').focus(); } };
$('#cb').onclick = openCart; $('#cx').onclick = () => ct.close();
$('#cv').onclick = () => { ct.close(); $('#games').scrollIntoView(); };
/* no payment service is connected yet */
$('#co').onclick = () => { $('#cm').textContent = 'Checkout is not open yet. Nothing was charged.'; };
showCart();
/* game pages link here with ?add=name */
const add = new URLSearchParams(location.search).get('add');
if (add && Object.hasOwn(shop, add)) { if (!cart.includes(add)) { cart.push(add); showCart(); } openCart(); try { history.replaceState(null, '', location.pathname + location.hash); } catch {} }

/* account window */
const ac = $('#ac'), pn = $('#pn2'), pass = $('#a-pass'), am = $('#am');
function eye(show) { pass.type = show ? 'text' : 'password'; $('#ey').setAttribute('aria-label', show ? 'Hide password' : 'Show password'); $('#ey use').setAttribute('href', show ? '#i-shut' : '#i-eye'); }
function tab(t) {
  const lg = t === 'log'; pn.classList.toggle('lgn', lg);
  $$('#tb button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t));
  $('#ab').textContent = lg ? 'Log in' : 'Create account'; $('#fg').hidden = !lg; $('#ac-t').innerHTML = lg ? 'Welcome back' : 'Join Kitzaru';
  $('#a-name').required = !lg; pass.autocomplete = lg ? 'current-password' : 'new-password'; am.textContent = '';
}
$$('[data-ac]').forEach(b => b.addEventListener('click', () => { menu.classList.remove('on'); mb.setAttribute('aria-expanded', false); tab(b.dataset.ac); ac.showModal(); }));
$$('#tb button').forEach(b => b.onclick = () => tab(b.dataset.t));
$('#ax').onclick = () => ac.close(); $('#ey').onclick = () => eye(pass.type === 'password');
[ac, ct].forEach(d => d.addEventListener('click', e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); } }));
ac.addEventListener('close', () => { pass.value = ''; eye(false); am.textContent = ''; });
/* no account server is connected yet: nothing typed here is sent or saved */
const soon = () => { am.textContent = 'Accounts are not open yet. Nothing was saved.'; };
$('#af').onsubmit = e => { e.preventDefault(); pass.value = ''; soon(); };
$('#goo').onclick = soon; $('#fg').onclick = soon;

/* request form */
$$('.kd button').forEach(b => b.onclick = () => $$('.kd button').forEach(x => x.setAttribute('aria-pressed', x === b)));
$('#fm').onsubmit = e => { e.preventDefault(); $('#fm .ms').textContent = 'Requests are not open yet. Nothing was sent.'; };
})();
