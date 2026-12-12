/* =====================================================================
   ACCOUNT + OFFLINE — loaded first on every page.
   Sign-in itself is Cloudflare Access (email code) in front of the whole
   site, so by the time this runs the parent is signed in.
   1. registers the service worker (offline app)
   2. sends parents without a family or consent to account.html
   3. keeps progress in sync: saved localStorage keys are copied to the
      account (/api/progress) and pulled back on other devices.
   Offline, it does nothing and the app works from the cache.
   ===================================================================== */
(function () {
  "use strict";
  /* ---------- offline app (PWA): register the service worker on every page ---------- */
  var SELF = document.currentScript && document.currentScript.src;
  if ("serviceWorker" in navigator && SELF && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(new URL("sw.js", SELF).href).then(function (reg) {
        function offer(w) {                     // a new version is ready: ask before switching
          if (!w || !navigator.serviceWorker.controller || document.getElementById("sw-update")) return;
          var no = false; try { no = localStorage.getItem("rc.lang2") === "no"; } catch (e) {}
          var b = document.createElement("button");
          b.id = "sw-update"; b.type = "button";
          b.textContent = no ? "Ny versjon klar. Trykk for å oppdatere" : "Update available. Tap to reload";
          b.style.cssText = "position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99998;" +
            "border:0;border-radius:999px;padding:12px 20px;min-height:48px;background:#2E3A44;color:#fff;" +
            "font:inherit;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.2);cursor:pointer";
          b.addEventListener("click", function () { b.dataset.clicked = "1"; w.postMessage("SKIP_WAITING"); location.reload(); });
          document.body.appendChild(b);
        }
        if (reg.waiting) offer(reg.waiting);
        reg.addEventListener("updatefound", function () {
          var w = reg.installing;
          if (w) w.addEventListener("statechange", function () { if (w.state === "installed") offer(w); });
        });
      }).catch(function () {});
      var reloading = false;
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        var b = document.getElementById("sw-update");
        if (!b || reloading) return;
        if (b.dataset.clicked) { reloading = true; location.reload(); } else b.remove();   // never reload mid-activity on its own
      });
    });
  }

  var ROOT = SELF ? new URL("./", SELF).pathname : "/";       // site root (gate.js lives there)
  var page = location.pathname.slice(ROOT.length).replace(/\.html$/, "");
  if (page === "account" || page === "privacy") return;    // these pages manage the account themselves

  /* ---------- which keys are saved to the account (same rule as worker/index.js) ---------- */
  var SYNC = /^(rc\.(?!voice\.|unlocked)[\w.-]+|ft\.[\w.-]+|nv\.[\w.-]+|sing\.[\w.-]+|rooms\.[\w.-]+|shapes\.[\w.-]+|isee\.[\w.-]+|count\.[\w.-]+|story\.[\w.-]+|ld_\w+)$/;
  var HEALTH = /^ld_/;
  var PEND = "ab.pending";                                   // keys changed here but not yet saved to the account
  var ls; try { ls = window.localStorage; } catch (e) { return; }
  if (!ls) return;
  var rawSet = Storage.prototype.setItem, rawDel = Storage.prototype.removeItem, rawGet = Storage.prototype.getItem;
  var health = false, ready = false, timer = null;
  function pending() { try { return JSON.parse(rawGet.call(ls, PEND)) || {}; } catch (e) { return {}; } }
  function syncable(k) { return SYNC.test(k) && (!HEALTH.test(k) || health); }
  function mark(k) {
    if (!SYNC.test(k)) return;                               // health keys are marked too; sent only with consent
    var p = pending(); p[k] = 1; rawSet.call(ls, PEND, JSON.stringify(p));
    if (ready) { clearTimeout(timer); timer = setTimeout(push, 1500); }
  }
  Storage.prototype.setItem = function (k, v) { rawSet.call(this, k, v); if (this === ls) mark(String(k)); };
  Storage.prototype.removeItem = function (k) { rawDel.call(this, k); if (this === ls) mark(String(k)); };

  function api(path, opts) {
    opts = opts || {}; opts.credentials = "same-origin";
    opts.headers = { "content-type": "application/json" };
    return fetch(ROOT + "api/" + path, opts);
  }
  function push(keepalive) {
    clearTimeout(timer);
    var p = pending(), out = {}, n = 0;
    for (var k in p) if (syncable(k)) { out[k] = rawGet.call(ls, k); n++; }   // raw string, or null = removed
    if (!n) return;
    api("progress", { method: "PUT", body: JSON.stringify(out), keepalive: !!keepalive }).then(function (r) {
      if (!r.ok) return;
      var left = pending();
      for (var k in out) if (rawGet.call(ls, k) === out[k]) delete left[k];   // unchanged since sent
      rawSet.call(ls, PEND, JSON.stringify(left));
    }).catch(function () {});                                // offline: stays pending, sent next time
  }
  addEventListener("pagehide", function () { if (ready) push(true); });
  addEventListener("online", function () { if (ready) push(); });

  // the Access sign-in has expired: the app still works from the cache, but offer to sign in so progress is saved
  function signedOut() {
    if (document.getElementById("ab-signin")) return;
    var no = rawGet.call(ls, "rc.lang2") === "no";
    var a = document.createElement("a");
    a.id = "ab-signin";
    a.href = ROOT + "api/login?next=" + encodeURIComponent(location.pathname + location.search);
    a.textContent = no ? "Logg inn igjen for å lagre fremgang" : "Sign in again to save progress";
    a.style.cssText = "position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99998;" +
      "border-radius:999px;padding:12px 20px;min-height:48px;box-sizing:border-box;background:#2E3A44;color:#fff;" +
      "font:inherit;font-weight:700;text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.2)";
    (document.body ? Promise.resolve() : new Promise(function (r) { addEventListener("DOMContentLoaded", r); }))
      .then(function () { document.body.appendChild(a); });
  }

  var touched = false;
  ["pointerdown", "keydown"].forEach(function (t) { addEventListener(t, function () { touched = true; }, { once: true, capture: true }); });

  api("me", { redirect: "manual" }).then(function (r) {
    if (r.type === "opaqueredirect" || r.status === 401) { signedOut(); return null; }
    return r.ok ? r.json() : null;
  }).then(function (me) {
    if (!me) return;
    if (!me.family || !me.consent.terms) {
      location.replace(ROOT + "account?next=" + encodeURIComponent(location.pathname + location.search + location.hash));
      return;
    }
    health = !!me.consent.health;
    return api("progress").then(function (r) { return r.ok ? r.json() : null; }).then(function (srv) {
      if (!srv) return;
      var p = pending(), changed = false;
      for (var k in srv) {
        if (p[k] || !syncable(k)) continue;                  // a change made here wins until it is saved
        var v = srv[k].value;                                // the raw localStorage string
        if (typeof v === "string" && rawGet.call(ls, k) !== v) { rawSet.call(ls, k, v); changed = true; }
      }
      ready = true;
      push();
      // pages read their settings when they open: show the saved ones, but never reload once the child is using the page
      if (changed && !touched && !sessionStorage.getItem("ab.synced")) {
        sessionStorage.setItem("ab.synced", "1");
        location.reload();
      }
    });
  }).catch(function () {});                                  // offline or the API is down: keep working locally
})();
