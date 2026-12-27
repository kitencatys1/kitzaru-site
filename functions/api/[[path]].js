// The Kitzaru server: accounts, the shop, game keys and requests. Runs on Cloudflare Pages.
// It needs a D1 database bound as DB (the tables make themselves). Secrets are set in Cloudflare, never in this file:
//   RESEND_API_KEY                           sends the codes that check an email address, and new passwords
//   STRIPE_SECRET_KEY                        checkout
//   STRIPE_WEBHOOK_SECRET                    refunds, and orders where the buyer closed the page too early
//   OWNER_EMAIL                              this Google account sees the requests and has every game
import list from "../_lib/downloads.js";
import locks from "../_lib/locks.js";

const GAMES = {
    "liminality-pools": { name: "Liminality Pools", cents: 399, code: "POOL", image: "liminality-pools-cover" },
    "paper-sky": { name: "Paper Sky", cents: 499, code: "PSKY", image: "paper-sky-scissors" },
    "hamsterydoo-2": { name: "HamsteryDoo V2", cents: 699, code: "HDOO", image: "hamsterydoo-2-cover" }
};
const DAY = 86400, SESSION = 60 * DAY, DEVICES = 3, OWNER_DEVICES = 20;
const te = new TextEncoder(), now = () => Math.floor(Date.now() / 1000);
const json = (o, status = 200, cookies = []) => { const r = new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY", "Strict-Transport-Security": "max-age=31536000" } }); cookies.forEach(c => r.headers.append("Set-Cookie", c)); return r; };
const go = (to, cookies = []) => { const r = new Response(null, { status: 302, headers: { Location: to, "Cache-Control": "no-store" } }); cookies.forEach(c => r.headers.append("Set-Cookie", c)); return r; };
class Stop extends Error { constructor(message, status = 400) { super(message); this.status = status; } }

const hex = u => [...u].map(b => b.toString(16).padStart(2, "0")).join("");
const b64 = u => btoa(String.fromCharCode(...u)), unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const random = (n = 32) => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha = async t => hex(new Uint8Array(await crypto.subtle.digest("SHA-256", te.encode(t))));
async function hmac(key, text) { const k = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]); return new Uint8Array(await crypto.subtle.sign("HMAC", k, te.encode(text))); }
function same(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }
async function slow(password, salt) { const k = await crypto.subtle.importKey("raw", te.encode(password), "PBKDF2", false, ["deriveBits"]); return hex(new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: te.encode(salt), iterations: 100000 }, k, 256))); }

let made = false;
async function tables(db) {
    if (made) return;
    await db.batch([
        "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT NOT NULL UNIQUE, name TEXT NOT NULL, pass TEXT, salt TEXT, google TEXT UNIQUE, at INTEGER NOT NULL)",
        "CREATE TABLE IF NOT EXISTS sessions (hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL, ends INTEGER NOT NULL)",
        "CREATE INDEX IF NOT EXISTS sessions_user ON sessions (user_id)",
        "CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, user_id INTEGER NOT NULL, payment TEXT, status TEXT NOT NULL, cents INTEGER NOT NULL, at INTEGER NOT NULL)",
        "CREATE INDEX IF NOT EXISTS orders_payment ON orders (payment)",
        "CREATE TABLE IF NOT EXISTS keys (hash TEXT PRIMARY KEY, order_id TEXT NOT NULL, user_id INTEGER NOT NULL, game TEXT NOT NULL, good INTEGER NOT NULL DEFAULT 1, at INTEGER NOT NULL, UNIQUE (order_id, game))",
        "CREATE INDEX IF NOT EXISTS keys_user ON keys (user_id)",
        "CREATE TABLE IF NOT EXISTS devices (token TEXT PRIMARY KEY, key_hash TEXT NOT NULL, device TEXT NOT NULL, name TEXT NOT NULL, at INTEGER NOT NULL, seen INTEGER NOT NULL, UNIQUE (key_hash, device))",
        "CREATE TABLE IF NOT EXISTS requests (id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, title TEXT NOT NULL, idea TEXT NOT NULL, email TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0, at INTEGER NOT NULL)",
        "CREATE TABLE IF NOT EXISTS saves (user_id INTEGER NOT NULL, game TEXT NOT NULL, data TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (user_id, game))",
        "CREATE TABLE IF NOT EXISTS codes (email TEXT PRIMARY KEY, kind TEXT NOT NULL, hash TEXT NOT NULL, codesalt TEXT NOT NULL, name TEXT, pass TEXT, salt TEXT, tries INTEGER NOT NULL, ends INTEGER NOT NULL, sent INTEGER NOT NULL, day INTEGER NOT NULL, n INTEGER NOT NULL)",
        "CREATE TABLE IF NOT EXISTS links (code TEXT PRIMARY KEY, wait TEXT NOT NULL UNIQUE, game TEXT NOT NULL, device TEXT NOT NULL, name TEXT NOT NULL, user_id INTEGER, ends INTEGER NOT NULL)",
        "CREATE TABLE IF NOT EXISTS site (k TEXT PRIMARY KEY, v TEXT NOT NULL)",
        "CREATE TABLE IF NOT EXISTS limits (k TEXT PRIMARY KEY, n INTEGER NOT NULL, ends INTEGER NOT NULL)"
    ].map(q => db.prepare(q)));
    try { await db.prepare("ALTER TABLE users ADD COLUMN ok INTEGER NOT NULL DEFAULT 0").run(); } catch { } // it is there already
    made = true;
}
async function limit(c, what, max, secs) {
    const k = what + "|" + c.ip, t = now();
    const r = await c.db.prepare("INSERT INTO limits (k, n, ends) VALUES (?1, 1, ?2) ON CONFLICT (k) DO UPDATE SET n = CASE WHEN ends <= ?3 THEN 1 ELSE n + 1 END, ends = CASE WHEN ends <= ?3 THEN ?2 ELSE ends END RETURNING n").bind(k, t + secs, t).first();
    if (Math.random() < .02) await c.db.prepare("DELETE FROM limits WHERE ends <= ?").bind(t).run();
    if (r.n > max) throw new Stop("Too many tries. Wait a little and try again.", 429);
}

/* ---------- accounts ---------- */
const cookie = (name, value, age, path = "/") => `${name}=${value}; Path=${path}; Max-Age=${age}; HttpOnly; Secure; SameSite=Lax`;
const readCookie = (c, name) => new RegExp("(?:^|;\\s*)" + name + "=([^;]+)").exec(c.request.headers.get("Cookie") || "")?.[1] || "";
async function who(c) {
    const t = readCookie(c, "kz"); if (!t) return null;
    return c.db.prepare("SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.hash = ? AND s.ends > ?").bind(await sha(t), now()).first();
}
const must = u => { if (!u) throw new Stop("Log in first.", 401); return u; };
/* only an address that Google has checked counts as the owner */
const owner = (c, u) => !!u?.google && !!c.env.OWNER_EMAIL && u.email === String(c.env.OWNER_EMAIL).trim().toLowerCase();
async function enter(c, id) {
    const t = random(); await c.db.batch([c.db.prepare("DELETE FROM sessions WHERE ends <= ?").bind(now()), c.db.prepare("INSERT INTO sessions (hash, user_id, ends) VALUES (?, ?, ?)").bind(await sha(t), id, now() + SESSION)]);
    return cookie("kz", t, SESSION);
}
const mail = s => { const e = String(s || "").trim().toLowerCase(); if (e.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) throw new Stop("That email does not look right."); return e; };
const tidy = (s, n) => String(s || "").replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, n);

/* an address is checked with a 6 digit code. Nothing changes on an account before the code is right. */
const mailOn = c => !!c.env.RESEND_API_KEY;
const post = (c, m) => fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: "Bearer " + c.env.RESEND_API_KEY.trim(), "Content-Type": "application/json" }, body: JSON.stringify({ from: "Kitzaru Studios <support@kitzaru.com>", ...m }) });
async function sendCode(c, email, kind, extra = {}) {
    await limit(c, "code", 10, 3600);
    const old = await c.db.prepare("SELECT sent, day, n FROM codes WHERE email = ?").bind(email).first(), t = now(), today = Math.floor(t / DAY);
    if (old && t - old.sent < 45) throw new Stop("A code was sent just now. Wait a minute before you ask for another.", 429);
    const n = old?.day === today ? old.n + 1 : 1; if (n > 8) throw new Stop("Too many codes for this email today. Try again tomorrow.", 429);
    let code = ""; while (code.length < 6) { const b = crypto.getRandomValues(new Uint8Array(1))[0]; if (b < 250) code += b % 10; }
    const salt = random(16);
    await c.db.prepare("INSERT OR REPLACE INTO codes (email, kind, hash, codesalt, name, pass, salt, tries, ends, sent, day, n) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?)").bind(email, kind, await sha(salt + code), salt, extra.name ?? null, extra.pass ?? null, extra.salt ?? null, t + 900, t, today, n).run();
    const what = kind === "reset" ? "Your code for a new password" : "Your Kitzaru code";
    const r = await post(c, { to: [email], subject: `${what}: ${code}`, text: `${what} is ${code}\n\nType it on kitzaru.com. It works for 15 minutes.\n\nDid you not ask for this? Then you can ignore this email.\n\nKitzaru Studios`, html: `<div style="font:16px/1.5 Arial,sans-serif;color:#111;max-width:460px"><p>${what}:</p><p style="font-size:36px;font-weight:700;letter-spacing:6px;margin:12px 0">${code}</p><p>Type it on kitzaru.com. It works for 15 minutes.</p><p style="color:#666">Did you not ask for this? Then you can ignore this email.</p><p>Kitzaru Studios</p></div>` });
    if (!r.ok) { console.error("mail", r.status, await r.text()); await c.db.prepare("DELETE FROM codes WHERE email = ?").bind(email).run(); throw new Stop("The email with your code could not be sent. Try again later, or press Continue with Google.", 502); }
    return json({ code: true });
}
const longEnough = p => { if (p.length < 8 || p.length > 200) throw new Stop("The password needs at least 8 characters."); return p; };
async function signup(c) {
    await limit(c, "signup", 8, 3600); const d = await c.body(), email = mail(d.email), pass = longEnough(String(d.password || "")), name = tidy(d.name, 40); if (!name) throw new Stop("Type your name.");
    const u = await c.db.prepare("SELECT id, ok, google FROM users WHERE email = ?").bind(email).first();
    if (u && (u.ok || u.google || !mailOn(c))) throw new Stop("This email has an account already. Log in instead.", 409);
    const salt = random(16), h = await slow(pass, salt); if (mailOn(c)) return sendCode(c, email, "sign", { name, pass: h, salt });
    const r = await c.db.prepare("INSERT INTO users (email, name, pass, salt, at) VALUES (?, ?, ?, ?, ?)").bind(email, name, h, salt, now()).run();
    return json({ ok: true }, 200, [await enter(c, r.meta.last_row_id)]);
}
async function login(c) {
    await limit(c, "login", 15, 900); const d = await c.body(), email = mail(d.email), pass = String(d.password || "").slice(0, 200);
    const u = await c.db.prepare("SELECT * FROM users WHERE email = ?").bind(email).first(), h = await slow(pass, u?.salt || "nobody");
    if (u && !u.pass) throw new Stop("This account uses Google. Press Continue with Google.");
    if (!u || !same(h, u.pass)) throw new Stop("The email or password is not right.", 401);
    if (!u.ok && !u.google && mailOn(c)) return sendCode(c, email, "sign");
    return json({ ok: true }, 200, [await enter(c, u.id)]);
}
/* the answer is the same with and without an account, so nobody can find out who has one */
async function forgot(c) {
    await limit(c, "forgot", 8, 3600); if (!mailOn(c)) throw new Stop("New passwords are not open yet.", 503); const email = mail((await c.body()).email);
    if (await c.db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first()) { try { await sendCode(c, email, "reset"); } catch (e) { if (e.status === 502) throw e; } } return json({ code: true });
}
async function verify(c) {
    await limit(c, "verify", 30, 900); const d = await c.body(), email = mail(d.email), code = String(d.code || "").replace(/\D/g, ""), bad = () => { throw new Stop("That code is not right, or it is too old. Ask for a new one.", 401); };
    // the try is counted before the code is compared, so many tries at once do not help
    const r = await c.db.prepare("UPDATE codes SET tries = tries + 1 WHERE email = ? AND ends > ? AND tries < 5 RETURNING *").bind(email, now()).first();
    if (!r || code.length !== 6 || !same(await sha(r.codesalt + code), r.hash)) bad();
    let pass = r.pass, salt = r.salt; if (r.kind === "reset") { salt = random(16); pass = await slow(longEnough(String(d.password || "")), salt); }
    // somebody else may have asked for the same address: the password has to be the one this person typed
    if (r.kind === "sign" && r.pass && !same(await slow(String(d.password || "").slice(0, 200), r.salt), r.pass)) bad();
    if (!(await c.db.prepare("UPDATE codes SET ends = 0 WHERE email = ? AND hash = ? AND ends > 0").bind(email, r.hash).run()).meta.changes) bad();
    let u = await c.db.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
    if (!u) { if (!pass) bad(); u = { id: (await c.db.prepare("INSERT INTO users (email, name, pass, salt, ok, at) VALUES (?, ?, ?, ?, 1, ?)").bind(email, r.name || email.split("@")[0], pass, salt, now()).run()).meta.last_row_id }; }
    else if (pass) await c.db.batch([c.db.prepare("UPDATE users SET ok = 1, name = COALESCE(?, name), pass = ?, salt = ? WHERE id = ?").bind(r.name, pass, salt, u.id), c.db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(u.id)]);
    else await c.db.prepare("UPDATE users SET ok = 1 WHERE id = ?").bind(u.id).run();
    return json({ ok: true }, 200, [await enter(c, u.id)]);
}
async function logout(c) { const t = readCookie(c, "kz"); if (t) await c.db.prepare("DELETE FROM sessions WHERE hash = ?").bind(await sha(t)).run(); return json({ ok: true }, 200, [cookie("kz", "", 0)]); }

async function everywhere(c) { const u = must(await who(c)); await c.db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(u.id).run(); return json({ ok: true }, 200, [cookie("kz", "", 0)]); }
/* orders stay, without a name: the tax office wants to see them. Everything else about the person goes. */
async function erase(c) {
    const u = must(await who(c)); await limit(c, "erase", 10, 3600); if (String((await c.body()).email || "").trim().toLowerCase() !== u.email) throw new Stop("Type the email of this account to delete it.");
    const q = ["DELETE FROM devices WHERE key_hash IN (SELECT hash FROM keys WHERE user_id = ?1)", "UPDATE keys SET good = 0 WHERE user_id = ?1", "DELETE FROM saves WHERE user_id = ?1", "DELETE FROM sessions WHERE user_id = ?1", "DELETE FROM users WHERE id = ?1"].map(t => c.db.prepare(t).bind(u.id));
    q.push(c.db.prepare("DELETE FROM codes WHERE email = ?").bind(u.email)); if (u.ok || u.google) q.push(c.db.prepare("DELETE FROM requests WHERE email = ?").bind(u.email));
    await c.db.batch(q); return json({ ok: true }, 200, [cookie("kz", "", 0)]);
}

const inside = s => /^\/(?![\/\\])[\w\-.\/?=&#]*$/.test(s || "") ? s : "/account";
/* Google sends a signed note that says who this is. It needs no secret: the client id is public, and the signature is checked with Google's public keys. */
const GOOGLE_ID = "64288774714-f8p5g4i0njqec0cvke48gf5lrvutt9h8.apps.googleusercontent.com";
const slip = (v, age) => `kzg=${v}; Path=/api/google; Max-Age=${age}; HttpOnly; Secure; SameSite=None`; // Google answers from its own address, so this one cookie has to come along from there
async function google(c) {
    const state = random(16), nonce = random(16), next = inside(c.url.searchParams.get("next")), to = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    to.search = new URLSearchParams({ client_id: GOOGLE_ID, redirect_uri: c.url.origin + "/api/google/back", response_type: "id_token", response_mode: "form_post", scope: "openid email profile", state, nonce, prompt: "select_account" });
    return go(to.href, [slip([state, nonce, encodeURIComponent(next)].join("."), 900)]);
}
const b64url = t => unb64(t.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat(-t.length & 3));
async function googleSays(token, nonce) {
    const [h, p, g] = String(token || "").split("."); if (!g) return null; const head = JSON.parse(new TextDecoder().decode(b64url(h))); if (head.alg !== "RS256") return null;
    const r = await fetch("https://www.googleapis.com/oauth2/v3/certs", { cf: { cacheTtl: 3600, cacheEverything: true } }), k = (await r.json()).keys?.find(x => x.kid === head.kid && x.kty === "RSA"); if (!k) return null;
    const key = await crypto.subtle.importKey("jwk", { kty: "RSA", n: k.n, e: k.e, alg: "RS256", ext: true }, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    if (!(await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64url(g), te.encode(h + "." + p)))) return null;
    const d = JSON.parse(new TextDecoder().decode(b64url(p)));
    return /^(https:\/\/)?accounts\.google\.com$/.test(d.iss) && d.aud === GOOGLE_ID && d.exp > now() && d.nonce && same(String(d.nonce), nonce) && d.sub && d.email && d.email_verified === true ? d : null;
}
async function googleBack(c) {
    const saved = readCookie(c, "kzg"), [state, nonce] = saved.split("."), next = inside(decodeURIComponent(saved.split(".").slice(2).join(".") || "/account")), clear = slip("", 0), fail = go("/?account=log&error=google", [clear]);
    if (c.request.method !== "POST" || !state || !nonce) return fail; const q = new URLSearchParams((await c.request.text()).slice(0, 20000)); if (!same(state, q.get("state") || "")) return fail;
    let g = null; try { g = await googleSays(q.get("id_token"), nonce); } catch (e) { console.error("google", e); } if (!g) return fail;
    const email = g.email.toLowerCase(); let u = await c.db.prepare("SELECT * FROM users WHERE google = ?").bind(g.sub).first();
    if (!u) {
        u = await c.db.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
        // Google proves whose address this is. A password made without checking the address does not, so that one stops working.
        if (u) await c.db.batch([c.db.prepare("UPDATE users SET google = ?, name = ?, ok = 1, pass = CASE WHEN ok = 1 THEN pass END, salt = CASE WHEN ok = 1 THEN salt END WHERE id = ?").bind(g.sub, tidy(g.given_name || g.name, 40) || u.name, u.id), c.db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(u.id)]);
        else u = { id: (await c.db.prepare("INSERT INTO users (email, name, google, ok, at) VALUES (?, ?, ?, 1, ?)").bind(email, tidy(g.given_name || g.name, 40) || email.split("@")[0], g.sub, now()).run()).meta.last_row_id };
    }
    return go(next, [clear, await enter(c, u.id)]);
}

/* ---------- one row for each bought game. The "key" is only a number behind it, nobody sees it ---------- */
// The site makes its own secrets the first time it runs and keeps them in the private database: nothing to paste anywhere.
// locks.js holds the code that opens each game, locked with the public half (GET key/public). Only this database can unlock it.
const RSA = { name: "RSA-OAEP", hash: "SHA-256" }; let OWN;
async function own(c) {
    if (OWN) return OWN; const get = async () => JSON.parse((await c.db.prepare("SELECT v FROM site WHERE k = 'pair'").first())?.v || "null"); let o = await get();
    if (!o) {
        const p = await crypto.subtle.generateKey({ ...RSA, modulusLength: 3072, publicExponent: new Uint8Array([1, 0, 1]) }, true, ["encrypt", "decrypt"]);
        // one row, so two first visits at the same time can not mix two pairs
        await c.db.prepare("INSERT OR IGNORE INTO site (k, v) VALUES ('pair', ?)").bind(JSON.stringify({ lock: JSON.stringify(await crypto.subtle.exportKey("jwk", p.privateKey)), public: b64(new Uint8Array(await crypto.subtle.exportKey("spki", p.publicKey))), own: b64(crypto.getRandomValues(new Uint8Array(32))) })).run();
        o = await get();
    }
    return OWN = { key: unb64(o.own), public: o.public, lock: await crypto.subtle.importKey("jwk", JSON.parse(o.lock), RSA, false, ["decrypt"]) };
}
const ready = () => Object.keys(GAMES).every(g => locks[g]);
const ABC = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
async function keyOf(c, ref, game) { const h = await hmac((await own(c)).key, `key|${ref}|${game}`); let s = GAMES[game].code; for (let i = 0; i < 20; i++) s += (i % 5 ? "" : "-") + ABC[h[i] & 31]; return s; }
const openKey = async (c, game) => b64(new Uint8Array(await crypto.subtle.decrypt(RSA, (await own(c)).lock, unb64(locks[game]))));
// a test key takes pretend cards, so the shop stays shut with one on the real address
const live = c => !/^(sk|rk)_test_/.test(String(c.env.STRIPE_SECRET_KEY).trim()) || !/(^|\.)kitzaru\.com$/.test(new URL(c.request.url).hostname);
const shopOn = c => !!(c.env.STRIPE_SECRET_KEY && ready() && live(c));

/* ---------- the shop ---------- */
async function stripe(c, path, data) {
    const r = await fetch("https://api.stripe.com/v1/" + path, { method: data ? "POST" : "GET", headers: { Authorization: "Bearer " + c.env.STRIPE_SECRET_KEY.trim(), "Stripe-Version": "2025-03-31.basil" }, body: data ? new URLSearchParams(data) : undefined }), j = await r.json();
    if (!r.ok) { console.error("stripe", r.status, j?.error?.message); throw new Stop("The payment page did not open. Try again in a moment.", 502); } return j;
}
const owned = async (c, u) => owner(c, u) ? Object.keys(GAMES) : (await c.db.prepare("SELECT DISTINCT game FROM keys WHERE user_id = ? AND good = 1").bind(u.id).all()).results.map(r => r.game);
/* Stripe's Managed Payments: Stripe is the seller on paper, and works out, takes and pays the sales tax. The price on the site is the whole price. It has to be on in the Stripe dashboard. */
async function checkout(c) {
    const u = must(await who(c)); if (!shopOn(c)) throw new Stop("Checkout is not open yet. Nothing was charged.", 503); await limit(c, "checkout", 20, 3600);
    const d = await c.body(), mine = await owned(c, u), want = [...new Set(Array.isArray(d.games) ? d.games : [])].filter(g => Object.hasOwn(GAMES, g));
    const buy = want.filter(g => !mine.includes(g)); if (!want.length) throw new Stop("Your cart is empty."); if (!buy.length) throw new Stop("You have these games already. They are in your account.", 409);
    const p = { mode: "payment", customer_email: u.email, client_reference_id: String(u.id), success_url: c.url.origin + "/account?paid={CHECKOUT_SESSION_ID}", cancel_url: c.url.origin + "/?cart=1", "metadata[user]": String(u.id), "metadata[games]": buy.join(","), "managed_payments[enabled]": "true" };
    buy.forEach((g, i) => { const k = `line_items[${i}]`; p[k + "[quantity]"] = "1"; p[k + "[price_data][currency]"] = "usd"; p[k + "[price_data][unit_amount]"] = String(GAMES[g].cents); p[k + "[price_data][tax_behavior]"] = "inclusive"; p[k + "[price_data][product_data][tax_code]"] = "txcd_10201000"; p[k + "[price_data][product_data][name]"] = GAMES[g].name; p[k + "[price_data][product_data][images][0]"] = `https://kitzaru.com/img/${GAMES[g].image}.jpg`; });
    return json({ url: (await stripe(c, "checkout/sessions", p)).url });
}
async function deliver(c, s) {
    if (s.payment_status !== "paid" || !s.metadata?.user || !s.metadata?.games) return false; const uid = Number(s.metadata.user), t = now();
    const q = [c.db.prepare("INSERT OR IGNORE INTO orders (id, user_id, payment, status, cents, at) VALUES (?, ?, ?, 'paid', ?, ?)").bind(s.id, uid, String(s.payment_intent || ""), s.amount_total | 0, t)];
    for (const g of s.metadata.games.split(",")) if (Object.hasOwn(GAMES, g)) q.push(c.db.prepare("INSERT OR IGNORE INTO keys (hash, order_id, user_id, game, at) VALUES (?, ?, ?, ?, ?)").bind(await sha(await keyOf(c, s.id, g)), s.id, uid, g, t));
    await c.db.batch(q); return true;
}
async function paid(c) { const u = must(await who(c)), id = String((await c.body()).id || ""); if (!shopOn(c) || !/^cs_[A-Za-z0-9_]{10,120}$/.test(id)) throw new Stop("That order was not found.", 404); await limit(c, "paid", 40, 3600); const s = await stripe(c, "checkout/sessions/" + id); if (s.metadata?.user !== String(u.id)) throw new Stop("That order was not found.", 404); return json({ ok: await deliver(c, s) }); }
async function hook(c) {
    const text = await c.request.text(), head = c.request.headers.get("Stripe-Signature") || "", sec = String(c.env.STRIPE_WEBHOOK_SECRET || "").trim(), t = /(?:^|,)t=(\d+)/.exec(head)?.[1];
    if (!sec || !t || Math.abs(now() - t) > 300) return json({ error: "no" }, 400);
    const good = hex(await hmac(te.encode(sec), t + "." + text)); if (![...head.matchAll(/v1=([0-9a-f]{64})/g)].some(m => same(m[1], good))) return json({ error: "no" }, 400);
    const e = JSON.parse(text), o = e.data.object;
    if (e.type === "checkout.session.completed" || e.type === "checkout.session.async_payment_succeeded") await deliver(c, o);
    if (e.type === "charge.refunded" && o.refunded && o.payment_intent) {
        const r = await c.db.prepare("SELECT id FROM orders WHERE payment = ?").bind(o.payment_intent).first();
        if (r) await c.db.batch([c.db.prepare("UPDATE orders SET status = 'refunded' WHERE id = ?").bind(r.id), c.db.prepare("DELETE FROM devices WHERE key_hash IN (SELECT hash FROM keys WHERE order_id = ?)").bind(r.id), c.db.prepare("UPDATE keys SET good = 0 WHERE order_id = ?").bind(r.id)]);
    }
    return json({ ok: true });
}

/* ---------- the account page ---------- */
const files = g => Object.fromEntries(["win", "mac"].filter(o => list[g]?.[o]).map(o => [o, list[g][o].size]));
async function library(c) {
    const u = must(await who(c)), out = []; const own = owner(c, u);
    const seen = new Set(); for (const r of (await c.db.prepare("SELECT order_id, game, at FROM keys WHERE user_id = ? AND good = 1 ORDER BY at DESC").bind(u.id).all()).results) if (!seen.has(r.game)) { seen.add(r.game); out.push({ game: r.game, files: files(r.game) }); }
    if (own) for (const g in GAMES) if (!seen.has(g)) out.push({ game: g, files: files(g) });
    return json({ name: u.name, email: u.email, owner: own, games: out });
}
async function download(c) {
    const u = await who(c), g = c.url.searchParams.get("game"), os = c.url.searchParams.get("os") === "mac" ? "mac" : "win"; if (!u) return go("/?account=log");
    if (!Object.hasOwn(GAMES, g || "") || !(await owned(c, u)).includes(g) || !list[g]?.[os]) return go("/account"); return whole(c, list[g][os]);
}
/* one file out of several: Cloudflare takes at most 25 MB a file */
function whole(c, f) {
    const { readable, writable } = typeof FixedLengthStream === "undefined" ? new TransformStream() : new FixedLengthStream(f.size);
    c.wait((async () => { try { for (const p of f.parts) { const r = await c.env.ASSETS.fetch(new URL("/files/" + p, c.url)); if (!r.ok) throw new Error(p + " " + r.status); await r.body.pipeTo(writable, { preventClose: true }); } await writable.close(); } catch (e) { console.error("download", e); await writable.abort(e).catch(() => { }); } })());
    return new Response(readable, { headers: { "Content-Type": "application/octet-stream", "Content-Length": String(f.size), "Content-Disposition": `attachment; filename="${f.name || "game.dat"}"`, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } });
}
/* updates for installed games: locked, so anyone may have it */
async function pack(c) { const f = list[c.url.searchParams.get("game")]?.pack; if (!f) throw new Stop("Not found.", 404); await limit(c, "pack", 12, 3600); return whole(c, f); }

/* ---------- the installed games ask here ---------- */
/* the game asks for a code and opens the browser. The player logs in there and says yes, and the waiting game gets its ticket. Nobody types a key. */
const ownKey = async (c, u, game) => {
    const r = await c.db.prepare("SELECT hash, order_id FROM keys WHERE user_id = ? AND game = ? AND good = 1 ORDER BY at DESC").bind(u.id, game).first(); if (r || !owner(c, u)) return r;
    const ref = "owner|" + u.id, hash = await sha(await keyOf(c, ref, game)); await c.db.prepare("INSERT OR IGNORE INTO keys (hash, order_id, user_id, game, at) VALUES (?, ?, ?, ?, ?)").bind(hash, ref, u.id, game, now()).run(); return { hash, order_id: ref };
};
async function room(c, key, device) {
    const old = (await c.db.prepare("SELECT device FROM devices WHERE key_hash = ?").bind(key.hash).all()).results, max = key.order_id.startsWith("owner|") ? OWNER_DEVICES : DEVICES;
    if (!old.some(x => x.device === device) && old.length >= max) throw new Stop(`This game is on ${max} computers already. Remove one in your account first.`, 409);
}
async function start(c) {
    await limit(c, "start", 40, 3600); const d = await c.body(), device = String(d.device || "");
    if (!/^[0-9a-f]{64}$/.test(device) || !Object.hasOwn(GAMES, d.game || "")) return json({ ok: false, error: "This version of the game is too old. Download it again." }); if (!ready()) return json({ ok: false, error: "The shop is not open yet." });
    const wait = random(), b = crypto.getRandomValues(new Uint8Array(8)), L = "ABCDEFGHJKMNPQRSTVWXYZ23456789", code = [...b].map(x => L[x % L.length]).join("").replace(/^(.{4})/, "$1-"), t = now();
    await c.db.batch([c.db.prepare("DELETE FROM links WHERE ends <= ?").bind(t), c.db.prepare("INSERT INTO links (code, wait, game, device, name, ends) VALUES (?, ?, ?, ?, ?, ?)").bind(await sha(code), await sha(wait), d.game, device, tidy(d.name, 40) || "Computer", t + 900)]);
    return json({ ok: true, wait, code, url: c.url.origin + "/link?c=" + code });
}
const linkOf = async (c, code) => { await limit(c, "link", 60, 900); const r = await c.db.prepare("SELECT * FROM links WHERE code = ? AND ends > ? AND user_id IS NULL").bind(await sha(String(code || "").toUpperCase().slice(0, 12)), now()).first(); if (!r) throw new Stop("This page is too old. Press Log in in the game again.", 404); return r; };
async function link(c) {
    const u = must(await who(c)), post = c.request.method === "POST", r = await linkOf(c, post ? (await c.body()).c : c.url.searchParams.get("c")), g = GAMES[r.game], info = { game: r.game, name: g.name, price: g.cents, computer: r.name, user: u.name, email: u.email };
    if (!(await owned(c, u)).includes(r.game)) return json({ ...info, owns: false }); if (!post) return json({ ...info, owns: true });
    await room(c, await ownKey(c, u, r.game), r.device); await c.db.prepare("UPDATE links SET user_id = ? WHERE code = ? AND user_id IS NULL").bind(u.id, r.code).run(); return json({ ...info, owns: true, done: true });
}
async function waiting(c) {
    const d = await c.body(), h = await sha(String(d.wait || "")), r = await c.db.prepare("SELECT * FROM links WHERE wait = ? AND device = ? AND ends > ?").bind(h, String(d.device || ""), now()).first();
    if (!r) return json({ ok: false, gone: true }); if (!r.user_id) return json({ ok: false });
    // only one answer for each code
    if (!(await c.db.prepare("DELETE FROM links WHERE wait = ?").bind(h).run()).meta.changes || !ready()) return json({ ok: false, gone: true });
    const u = await c.db.prepare("SELECT * FROM users WHERE id = ?").bind(r.user_id).first(), key = u && await ownKey(c, u, r.game); if (!key) return json({ ok: false, gone: true });
    await room(c, key, r.device); const token = random(), t = now(); await c.db.prepare("INSERT OR REPLACE INTO devices (token, key_hash, device, name, at, seen) VALUES (?, ?, ?, ?, ?, ?)").bind(await sha(token), key.hash, r.device, r.name, t, t).run();
    return json({ ok: true, token, open: await openKey(c, r.game) });
}
async function check(c) {
    const d = await c.body(), h = await sha(String(d.token || "")), r = await c.db.prepare("SELECT d.token FROM devices d JOIN keys k ON k.hash = d.key_hash WHERE d.token = ? AND d.device = ? AND k.good = 1").bind(h, String(d.device || "")).first();
    if (!r) return json({ ok: false, gone: true }); await c.db.prepare("UPDATE devices SET seen = ? WHERE token = ?").bind(now(), h).run(); const p = Object.hasOwn(list, d.game || "") ? list[d.game].pack : null; return json({ ok: true, pack: p && { n: p.n, size: p.size, url: p.url } });
}
async function computers(c) {
    const u = must(await who(c));
    if (c.request.method === "POST") { const d = await c.body(); await c.db.prepare("DELETE FROM devices WHERE token = ? AND key_hash IN (SELECT hash FROM keys WHERE user_id = ?)").bind(String(d.id || ""), u.id).run(); }
    return json({ computers: (await c.db.prepare("SELECT d.token AS id, d.name, d.seen, k.game FROM devices d JOIN keys k ON k.hash = d.key_hash WHERE k.user_id = ? ORDER BY d.seen DESC").bind(u.id).all()).results });
}

/* ---------- requests ---------- */
async function request(c) {
    await limit(c, "request", 6, 3600); const d = await c.body(), kind = ["Game", "Website", "App"].includes(d.kind) ? d.kind : "Game", title = tidy(d.title, 120), idea = tidy(d.idea, 5000), email = mail(d.email); if (!title || !idea) throw new Stop("Type a title and your idea.");
    await c.db.prepare("INSERT INTO requests (kind, title, idea, email, at) VALUES (?, ?, ?, ?, ?)").bind(kind, title, idea, email, now()).run();
    if (mailOn(c) && c.env.OWNER_EMAIL) c.wait(post(c, { to: [String(c.env.OWNER_EMAIL).trim()], reply_to: email, subject: `New request: ${title.replace(/\s+/g, " ").slice(0, 80)}`, text: `${kind}: ${title}\n\n${idea}\n\nFrom ${email}. Answer this email to write to them.\nAll requests: https://kitzaru.com/account` }).catch(e => console.error("alert", e)));
    return json({ ok: true });
}
async function requests(c) {
    if (!owner(c, await who(c))) throw new Stop("Not found.", 404);
    if (c.request.method === "POST") { const d = await c.body(); await c.db.prepare("UPDATE requests SET done = ? WHERE id = ?").bind(d.done ? 1 : 0, d.id | 0).run(); }
    return json({ requests: (await c.db.prepare("SELECT * FROM requests ORDER BY done, at DESC LIMIT 200").all()).results });
}

/* the browser HamsteryDoo keeps its save in the account */
async function save(c) {
    const u = must(await who(c)), g = "hamsterydoo-2";
    if (c.request.method === "PUT") { const t = String((await c.body(300000)).data || ""); if (t.length < 4 || t.length > 250000) throw new Stop("Too big."); await c.db.prepare("INSERT OR REPLACE INTO saves (user_id, game, data, at) VALUES (?, ?, ?, ?)").bind(u.id, g, t, now()).run(); return json({ ok: true }); }
    const r = await c.db.prepare("SELECT data FROM saves WHERE user_id = ? AND game = ?").bind(u.id, g).first(); return r ? json({ project: r }) : json({ error: "Nothing saved yet." }, 404);
}
async function me(c) { const u = await who(c); return json({ user: u ? { username: u.name, email: u.email, owner: owner(c, u), games: await owned(c, u) } : null, google: true, mail: mailOn(c), shop: shopOn(c) }); }

const R = {
    "GET me": me, "POST signup": signup, "POST login": login, "POST logout": logout, "POST logout/all": everywhere, "POST account/delete": erase, "POST verify": verify, "POST forgot": forgot, "GET google": google, "GET google/back": googleBack, "POST google/back": googleBack,
    "POST checkout": checkout, "POST paid": paid, "POST stripe": hook, "GET library": library, "GET download": download, "GET pack": pack, "GET computers": computers, "POST computers": computers,
    "POST key/start": start, "POST key/wait": waiting, "GET link": link, "POST link": link, "POST key/check": check, "GET key/public": async c => json({ public: (await own(c)).public }), "POST request": request, "GET requests": requests, "POST requests": requests, "GET projects/hamsterydoo2": save, "PUT projects/hamsterydoo2": save
};
const FREE = ["POST google/back", "POST stripe", "POST key/start", "POST key/wait", "POST key/check"]; // these come from programs, not from our pages
export async function onRequest({ request, env, params, waitUntil }) {
    const url = new URL(request.url), id = request.method + " " + [].concat(params.path || []).join("/"), run = R[id]; if (!run) return json({ error: "Not found." }, 404);
    if (request.method !== "GET" && !FREE.includes(id) && request.headers.get("Origin") !== url.origin) return json({ error: "Not allowed." }, 403);
    if (!env.DB) return id === "GET me" ? json({ user: null, google: false, shop: false, off: true }) : id.startsWith("GET google") ? go("/?account=log&error=google") : json({ error: "Accounts are not open yet. Nothing was saved." }, 503);
    const c = { request, env, url, db: env.DB, wait: p => waitUntil?.(p), ip: request.headers.get("CF-Connecting-IP") || "?", async body(max = 20000) { const t = await request.text(); if (t.length > max) throw new Stop("Too big.", 413); try { const o = JSON.parse(t || "{}"); return o && typeof o === "object" ? o : {}; } catch { throw new Stop("That did not arrive right. Try again."); } } };
    try { await tables(c.db); return await run(c); } catch (e) { if (e instanceof Stop) return json({ error: e.message }, e.status); console.error(id, e); return json({ error: "Something went wrong. Try again in a moment." }, 500); }
}
