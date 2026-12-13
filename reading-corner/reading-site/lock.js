/* =====================================================================
   GROWN-UP LOCK: the parent PIN and the 30-minute idle return.
   - The PIN (4 or 6 digits) lives only on this device, hashed with
     PBKDF2-SHA256 and a random salt (ab.pin). It is never synced, so it
     works offline. After 5 wrong tries the pad waits 60 seconds.
   - Idle: the last touch/key time is kept in ab.active. After 30 minutes
     with no activity in the grown-up area, the app goes back to child
     mode (also when the tablet wakes up or the app is reopened later).
   - Grown-up pages load this file with data-grown: in child mode they
     send the child back to the board, and when idle they do the same
     (data-grown="idle": only the idle return).
   modes.js draws the PIN pad; this file only stores and checks.
   ===================================================================== */
(function () {
  "use strict";
  var PIN = "ab.pin", WAIT = "ab.pinWait", TRIES = "ab.pinTries", ACT = "ab.active", MODE = "ab.mode";
  var IDLE_MS = 30 * 60 * 1000, MAX_TRIES = 5, WAIT_MS = 60 * 1000, ITER = 150000;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function b64(buf) { return btoa(String.fromCharCode.apply(null, new Uint8Array(buf))); }
  function unb64(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }

  function stored() { try { var p = JSON.parse(get(PIN)); return p && p.hash ? p : null; } catch (e) { return null; } }
  function derive(pin, salt, iter) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]).then(function (key) {
      return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: salt, iterations: iter }, key, 256);
    });
  }
  var canHash = !!(window.crypto && crypto.subtle && window.TextEncoder);

  var Lock = {
    IDLE_MS: IDLE_MS,
    canHash: canHash,
    hasPin: function () { return !!stored(); },
    pinLength: function () { var p = stored(); return p ? p.len : 0; },
    setPin: function (pin) {
      if (!/^(\d{4}|\d{6})$/.test(pin)) return Promise.reject(new Error("PIN must be 4 or 6 digits"));
      if (!canHash) return Promise.reject(new Error("no crypto"));
      var salt = crypto.getRandomValues(new Uint8Array(16));
      return derive(pin, salt, ITER).then(function (bits) {
        put(PIN, JSON.stringify({ v: 1, len: pin.length, it: ITER, salt: b64(salt), hash: b64(bits) }));
        put(TRIES, null); put(WAIT, null);
      });
    },
    clearPin: function () { put(PIN, null); put(TRIES, null); put(WAIT, null); },
    // ms to wait before the next try (0 = may try now)
    waitLeft: function () { var w = Number(get(WAIT) || 0) - Date.now(); return w > 0 ? w : 0; },
    // resolves true / false; false also counts towards the 60-second wait
    check: function (pin) {
      var p = stored();
      if (!p || !canHash) return Promise.resolve(false);
      if (Lock.waitLeft()) return Promise.resolve(false);
      return derive(pin, unb64(p.salt), p.it || ITER).then(function (bits) {
        var ok = b64(bits) === p.hash;
        if (ok) { put(TRIES, null); put(WAIT, null); return true; }
        var n = Number(get(TRIES) || 0) + 1;
        if (n >= MAX_TRIES) { put(TRIES, null); put(WAIT, String(Date.now() + WAIT_MS)); } else put(TRIES, String(n));
        return false;
      });
    },

    /* ---------- idle ---------- */
    touch: function () { put(ACT, String(Date.now())); },
    idleTooLong: function () { var t = Number(get(ACT) || 0); return t > 0 && Date.now() - t > IDLE_MS; },
    // calls onIdle once the grown-up area has been left alone for 30 minutes
    watchIdle: function (onIdle) {
      var last = 0;
      function seen() { var n = Date.now(); if (n - last > 10000) { last = n; Lock.touch(); } }
      function check() { if (document.visibilityState !== "hidden" && Lock.idleTooLong()) onIdle(); }
      ["pointerdown", "keydown", "wheel", "touchstart", "scroll"].forEach(function (t) {
        window.addEventListener(t, seen, { passive: true, capture: true });
      });
      document.addEventListener("visibilitychange", check);
      window.addEventListener("pageshow", check);
      window.addEventListener("focus", check);
      setInterval(check, 30000);
    },
  };
  window.AbLock = Lock;

  // grown-up pages. data-grown="idle" (account, privacy) only adds the idle
  // return: gate.js may send a new parent to the account page in any mode.
  var me = document.currentScript;
  if (me && me.hasAttribute("data-grown")) {
    var toBoard = function () { put(MODE, "child"); location.replace("index.html"); };
    var idleOnly = me.getAttribute("data-grown") === "idle";
    if ((!idleOnly && get(MODE) === "child") || Lock.idleTooLong()) { toBoard(); return; }
    Lock.touch();
    Lock.watchIdle(toBoard);
  }
})();
