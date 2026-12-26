// Playing together: this only passes the first handshake between players, after that they talk straight to each other.
const ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const MAX_AGE = 15 * 60 * 1000;
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

// Our own Windows games run on http://127.0.0.1 and may use this too. Other websites may not.
export async function onRequest(ctx) {
    const from = ctx.request.headers.get("Origin") || "", own = /^http:\/\/127\.0\.0\.1:\d{1,5}$/.test(from);
    if (ctx.request.method === "OPTIONS") return new Response(null, { status: own ? 204 : 403, headers: own ? { "Access-Control-Allow-Origin": from, "Access-Control-Allow-Methods": "GET, POST", "Access-Control-Allow-Headers": "X-Kitzaru, Content-Type", "Access-Control-Max-Age": "86400", "Vary": "Origin" } : {} });
    const r = await answer(ctx);
    if (own) { r.headers.set("Access-Control-Allow-Origin", from); r.headers.set("Vary", "Origin"); }
    return r;
}
async function answer({ request, env, params }) {
    if (!env.DB) return json({ error: "Online play isn't switched on yet (no database connected). Use Same computer for now." }, 503);
    const method = request.method;
    const path = "/" + [].concat(params.path || []).join("/");
    if (method !== "GET" && request.headers.get("X-Kitzaru") !== "1") return json({ error: "Bad request." }, 403);
    const db = env.DB, now = Date.now(), url = new URL(request.url);
    try {
        await db.batch([
            db.prepare("CREATE TABLE IF NOT EXISTS mp_rooms (room TEXT PRIMARY KEY, t INTEGER NOT NULL)"),
            db.prepare("CREATE TABLE IF NOT EXISTS mp_signal (id INTEGER PRIMARY KEY AUTOINCREMENT, room TEXT NOT NULL, to_id TEXT NOT NULL, from_id TEXT NOT NULL, kind TEXT NOT NULL, data TEXT NOT NULL, t INTEGER NOT NULL)"),
            db.prepare("CREATE INDEX IF NOT EXISTS mp_signal_room ON mp_signal (room, to_id, id)"),
            db.prepare("CREATE TABLE IF NOT EXISTS mp_public (room TEXT PRIMARY KEY, game TEXT NOT NULL, t INTEGER NOT NULL)"),
            db.prepare("DELETE FROM mp_public WHERE t < ?").bind(now - 30000),
            db.prepare("DELETE FROM mp_signal WHERE t < ?").bind(now - MAX_AGE),
            db.prepare("DELETE FROM mp_rooms WHERE t < ?").bind(now - 3 * MAX_AGE),
        ]);

        if (method === "POST") {
            await db.prepare("CREATE TABLE IF NOT EXISTS limits (k TEXT PRIMARY KEY, n INTEGER NOT NULL, ends INTEGER NOT NULL)").run();
            const host = path === "/host", t = Math.floor(now / 1000), k = (host ? "mphost|" : "mp|") + (request.headers.get("CF-Connecting-IP") || "?");
            const l = await db.prepare("INSERT INTO limits (k, n, ends) VALUES (?1, 1, ?2) ON CONFLICT (k) DO UPDATE SET n = CASE WHEN ends <= ?3 THEN 1 ELSE n + 1 END, ends = CASE WHEN ends <= ?3 THEN ?2 ELSE ends END RETURNING n").bind(k, t + 600, t).first();
            if (l.n > (host ? 40 : 1500)) return json({ error: "Too many tries. Wait a few minutes." }, 429);
        }

        if (method === "POST" && path === "/host") {
            for (let tries = 0; tries < 8; tries++) {
                const b = crypto.getRandomValues(new Uint8Array(4));
                const room = [...b].map(v => ALPHA[v % ALPHA.length]).join("");
                const r = await db.prepare("INSERT OR IGNORE INTO mp_rooms (room, t) VALUES (?, ?)").bind(room, now).run();
                if (r.meta && r.meta.changes) return json({ room });
            }
            return json({ error: "Couldn't make a room. Try again." }, 500);
        }

        if (method === "POST" && path === "/signal") {
            let b; try { b = await request.json(); } catch { return json({ error: "Bad request." }, 400); }
            const ok = /^[A-Z0-9]{4}$/.test(b.room || "") && /^[a-z0-9]{1,12}$/.test(b.from || "") && /^[a-z0-9]{1,12}$/.test(b.to || "")
                && ["offer", "answer"].includes(b.kind) && typeof b.data === "string" && b.data.length <= 12000;
            if (!ok) return json({ error: "Bad request." }, 400);
            const room = await db.prepare("SELECT room FROM mp_rooms WHERE room = ?").bind(b.room).first();
            if (!room) return json({ error: "No room with that code." }, 404);
            const n = await db.prepare("SELECT COUNT(*) AS n FROM mp_signal WHERE room = ?").bind(b.room).first();
            if (n && n.n > 120) return json({ error: "That room is full of requests. Make a new one." }, 429);
            await db.prepare("INSERT INTO mp_signal (room, to_id, from_id, kind, data, t) VALUES (?, ?, ?, ?, ?, ?)").bind(b.room, b.to, b.from, b.kind, b.data, now).run();
            return json({ ok: true });
        }

        if (method === "GET" && path === "/poll") {
            const room = url.searchParams.get("room") || "", id = url.searchParams.get("id") || "", after = parseInt(url.searchParams.get("after") || "0", 10) || 0;
            if (!/^[A-Z0-9]{4}$/.test(room) || !/^[a-z0-9]{1,12}$/.test(id)) return json({ error: "Bad request." }, 400);
            const rs = await db.prepare("SELECT id, from_id AS \"from\", kind, data FROM mp_signal WHERE room = ? AND to_id = ? AND id > ? ORDER BY id LIMIT 20").bind(room, id, after).all();
            return json({ msgs: rs.results || [] });
        }
        // Open public rooms for quick play: the host refreshes every few seconds while it is waiting for players.
        if (method === "POST" && path === "/public") {
            let b; try { b = await request.json(); } catch { return json({ error: "Bad request." }, 400); }
            if (!/^[A-Z0-9]{4}$/.test(b.room || "") || !/^[a-z0-9-]{1,20}$/.test(b.game || "")) return json({ error: "Bad request." }, 400);
            const room = await db.prepare("SELECT room FROM mp_rooms WHERE room = ?").bind(b.room).first();
            if (!room) return json({ error: "No room with that code." }, 404);
            if (b.open === false) await db.prepare("DELETE FROM mp_public WHERE room = ?").bind(b.room).run();
            else await db.prepare("INSERT OR REPLACE INTO mp_public (room, game, t) VALUES (?, ?, ?)").bind(b.room, b.game, now).run();
            return json({ ok: true });
        }
        if (method === "GET" && path === "/find") {
            const game = url.searchParams.get("game") || "";
            if (!/^[a-z0-9-]{1,20}$/.test(game)) return json({ error: "Bad request." }, 400);
            const r = await db.prepare("SELECT room FROM mp_public WHERE game = ? AND t > ? ORDER BY t DESC LIMIT 1").bind(game, now - 20000).first();
            return json({ room: r ? r.room : null });
        }
        // Lobby list (Hamster Party): like /public, with a name, the chosen game and how many are in it.
        if (path === "/lobby" || path === "/lobbies") {
            await db.batch([
                db.prepare("CREATE TABLE IF NOT EXISTS mp_lobby (room TEXT PRIMARY KEY, game TEXT NOT NULL, name TEXT NOT NULL, mode TEXT NOT NULL, n INTEGER NOT NULL, max INTEGER NOT NULL, t INTEGER NOT NULL)"),
                db.prepare("DELETE FROM mp_lobby WHERE t < ?").bind(now - 30000),
            ]);
            if (method === "GET" && path === "/lobbies") {
                const game = url.searchParams.get("game") || "";
                if (!/^[a-z0-9-]{1,20}$/.test(game)) return json({ error: "Bad request." }, 400);
                const rs = await db.prepare("SELECT room, name, mode, n, max FROM mp_lobby WHERE game = ? AND t > ? ORDER BY n DESC, t DESC LIMIT 20").bind(game, now - 20000).all();
                return json({ rooms: rs.results || [] });
            }
            if (method === "POST" && path === "/lobby") {
                let b; try { b = await request.json(); } catch { return json({ error: "Bad request." }, 400); }
                if (!/^[A-Z0-9]{4}$/.test(b.room || "") || !/^[a-z0-9-]{1,20}$/.test(b.game || "")) return json({ error: "Bad request." }, 400);
                if (b.open === false) { await db.prepare("DELETE FROM mp_lobby WHERE room = ?").bind(b.room).run(); return json({ ok: true }); }
                const room = await db.prepare("SELECT room FROM mp_rooms WHERE room = ?").bind(b.room).first();
                if (!room) return json({ error: "No room with that code." }, 404);
                const name = String(b.name || "").replace(/[^\p{L}\p{N} _.-]/gu, "").trim().slice(0, 14) || "Player", mode = /^[a-z0-9-]{0,20}$/.test(b.mode || "") ? b.mode || "" : "";
                const max = Math.min(16, Math.max(2, b.max | 0)), n = Math.min(max, Math.max(1, b.n | 0));
                await db.batch([
                    db.prepare("INSERT OR REPLACE INTO mp_lobby (room, game, name, mode, n, max, t) VALUES (?, ?, ?, ?, ?, ?, ?)").bind(b.room, b.game, name, mode, n, max, now),
                    db.prepare("UPDATE mp_rooms SET t = ? WHERE room = ?").bind(now, b.room), // an open lobby keeps its code alive
                ]);
                return json({ ok: true });
            }
        }
        return json({ error: "Not found." }, 404);
    } catch (e) {
        return json({ error: "Multiplayer server error." }, 500);
    }
}
