/* Kitzaru multiplayer for browser games.
   One player hosts, the others join with a 4-letter code (or quick play finds an open room).
   Players talk straight to each other over WebRTC; the server only passes the first handshake. */
(function () {
  var ICE = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }] };
  var rid = function () { return Math.random().toString(36).slice(2, 10); };
  function api(path, opt) {
    return fetch("/mp/" + path, Object.assign({ headers: { "X-Kitzaru": "1", "Content-Type": "application/json" } }, opt || {})).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || "Server answered " + r.status); return j; });
    });
  }
  function waitIce(pc) {
    return new Promise(function (res) {
      if (pc.iceGatheringState === "complete") return res();
      var f = function () { if (pc.iceGatheringState === "complete") { pc.removeEventListener("icegatheringstatechange", f); res(); } };
      pc.addEventListener("icegatheringstatechange", f); setTimeout(res, 3500);
    });
  }
  function create(o) {
    var N = { id: rid(), room: "", isHost: false, game: o.game, max: o.max || 6, guests: new Map(), up: null, open: false };
    var epoch = 0, pollT = 0, beatT = 0, pollAfter = 0, isPublic = false;
    function emit(k, a, b) { if (o[k]) o[k](a, b); }
    function wire(dc, peer) {
      dc.onopen = function () { if (N.isHost) emit("onJoin", peer); else { N.open = true; emit("onOpen"); } };
      dc.onmessage = function (e) { var m; try { m = JSON.parse(e.data); } catch (x) { return; } emit("onMsg", peer, m); };
      var gone = function () {
        if (N.isHost) { if (N.guests.delete(peer)) emit("onLeave", peer); }
        else if (N.open) { N.open = false; emit("onClose"); }
      };
      dc.onclose = gone;
    }
    N.send = function (m) {
      var s = JSON.stringify(m);
      if (N.isHost) N.guests.forEach(function (d) { if (d.readyState === "open") d.send(s); });
      else if (N.up && N.up.readyState === "open") N.up.send(s);
    };
    N.sendTo = function (id, m) { var d = N.guests.get(id); if (d && d.readyState === "open") d.send(JSON.stringify(m)); };
    N.sendExcept = function (id, m) { var s = JSON.stringify(m); N.guests.forEach(function (d, k) { if (k !== id && d.readyState === "open") d.send(s); }); };
    N.count = function () { return N.isHost ? N.guests.size + 1 : 0; };
    N.leave = function () {
      epoch++; clearInterval(pollT); clearInterval(beatT);
      if (N.isHost && N.room && isPublic) api("public", { method: "POST", body: JSON.stringify({ room: N.room, game: N.game, open: false }) }).catch(function () {});
      N.guests.forEach(function (d) { try { d.close(); } catch (e) {} }); N.guests.clear();
      if (N.up) { try { N.up.close(); } catch (e) {} N.up = null; }
      N.room = ""; N.isHost = false; N.open = false; isPublic = false;
    };
    N.closePublic = function () {
      if (!isPublic) return; isPublic = false; clearInterval(beatT);
      api("public", { method: "POST", body: JSON.stringify({ room: N.room, game: N.game, open: false }) }).catch(function () {});
    };
    N.host = function (pub) {
      N.leave(); var my = ++epoch;
      return api("host", { method: "POST", body: "{}" }).then(function (r) {
        if (my !== epoch) return "";
        N.isHost = true; N.room = r.room; pollAfter = 0;
        pollT = setInterval(function () {
          if (my !== epoch) return;
          api("poll?room=" + N.room + "&id=host&after=" + pollAfter).then(function (j) {
            j.msgs.forEach(function (m) { pollAfter = Math.max(pollAfter, m.id); if (m.kind === "offer") accept(m.from, m.data, my); });
          }).catch(function () {});
        }, 1000);
        if (pub) {
          isPublic = true;
          var beat = function () { if (my === epoch && isPublic) api("public", { method: "POST", body: JSON.stringify({ room: N.room, game: N.game }) }).catch(function () {}); };
          beat(); beatT = setInterval(beat, 6000);
        }
        return r.room;
      });
    };
    function accept(from, sdp, my) {
      if (N.guests.has(from) || N.guests.size + 1 >= N.max) return;
      var pc = new RTCPeerConnection(ICE);
      pc.ondatachannel = function (e) { N.guests.set(from, e.channel); wire(e.channel, from); };
      pc.setRemoteDescription({ type: "offer", sdp: sdp }).then(function () { return pc.createAnswer(); })
        .then(function (a) { return pc.setLocalDescription(a); }).then(function () { return waitIce(pc); })
        .then(function () {
          if (my !== epoch) return;
          return api("signal", { method: "POST", body: JSON.stringify({ room: N.room, from: "host", to: from, kind: "answer", data: pc.localDescription.sdp }) });
        }).catch(function () {});
    }
    N.join = function (code) {
      code = (code || "").trim().toUpperCase();
      if (!/^[A-Z0-9]{4}$/.test(code)) return Promise.reject(new Error("Type the 4-letter code"));
      N.leave(); var my = ++epoch;
      var pc = new RTCPeerConnection(ICE), dc = pc.createDataChannel("g");
      return pc.createOffer().then(function (off) { return pc.setLocalDescription(off); }).then(function () { return waitIce(pc); }).then(function () {
        return api("signal", { method: "POST", body: JSON.stringify({ room: code, from: N.id, to: "host", kind: "offer", data: pc.localDescription.sdp }) });
      }).then(function () {
        N.room = code; N.isHost = false; N.up = dc; wire(dc, "host");
        return new Promise(function (res, rej) {
          var after = 0, tries = 0;
          var t = setInterval(function () {
            if (my !== epoch) { clearInterval(t); return rej(new Error("Cancelled")); }
            if (N.open) { clearInterval(t); return res(code); }
            if (++tries > 30) { clearInterval(t); N.leave(); return rej(new Error("The host did not answer. Check the code.")); }
            api("poll?room=" + code + "&id=" + N.id + "&after=" + after).then(function (j) {
              j.msgs.forEach(function (m) { after = Math.max(after, m.id); if (m.kind === "answer") pc.setRemoteDescription({ type: "answer", sdp: m.data }).catch(function () {}); });
            }).catch(function () {});
          }, 1000);
        });
      });
    };
    N.quick = function () {
      return api("find?game=" + N.game).then(function (r) {
        if (r.room) return N.join(r.room).catch(function () { return N.host(true); });
        return N.host(true);
      });
    };
    return N;
  }
  window.SBNet = { create: create };
})();
