/* =====================================================================
   PASSWORD GATE — asks for the family password once per device.
   This keeps casual visitors out. It is NOT strong security: anyone who
   knows a picture's exact web address can still open that one file.
   For real protection also turn on Cloudflare Access (see guide).
   To change the password: tell Claude, or replace PASS_HASH below.
   ===================================================================== */
(function () {
  "use strict";
  var PASS_HASH = "23v3szjxkw4";            // hash of the password (lower-case), not the password itself
  var KEY = "rc.unlocked";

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

  function hash(str) {                   // small non-reversible-looking hash (cyrb53)
    var h1 = 0xdeadbeef ^ 7, h2 = 0x41c6ce57 ^ 7;
    for (var i = 0, ch; i < str.length; i++) {
      ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }
  function get() { try { return localStorage.getItem(KEY) || sessionStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) { try { sessionStorage.setItem(KEY, v); } catch (e2) {} } }

  // Open erisha.xyz/?language to see this screen again and switch language.
  var ASK = /[?&](language|språk|sprak)\b/i.test(location.search);
  if (get() === PASS_HASH && !ASK) return;       // already unlocked on this device

  // hide the page until the password is entered
  var hide = document.createElement("style");
  hide.id = "gate-hide";
  hide.textContent = "body > *:not(#gate){display:none !important}";
  document.head.appendChild(hide);

  var NO = false; try { NO = localStorage.getItem("rc.lang2") === "no"; } catch (e) {}
  var START_NO = NO;
  var T = {
    title: ["AutiBoard", "AutiBoard"], ask: ["Enter the family password", "Skriv inn familiepassordet"],
    open: ["Open", "Åpne"], err: ["That's not right. Try again.", "Det var feil. Prøv igjen."], lang: ["Language", "Språk"]
  };
  function t(k) { return T[k][NO ? 1 : 0]; }
  function show() {
    var g = document.createElement("div");
    g.id = "gate";
    g.innerHTML =
      '<style>' +
      '#gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:16px;background:#F6F1E9;' +
      'font-family:"Andika","Segoe UI",system-ui,sans-serif;color:#2E3A44}' +
      '#gate form{background:#FFFDF9;border:2px solid #E3DACB;border-radius:24px;padding:28px 24px;width:min(420px,100%);text-align:center}' +
      '#gate .lock{font-size:56px;line-height:1}' +
      '#gate h1{margin:10px 0 4px;font-size:1.6rem}' +
      '#gate p{margin:0 0 18px;color:#5E6B75}' +
      '#gate input{width:100%;font:inherit;font-size:1.3rem;padding:14px 16px;border:2px solid #E3DACB;border-radius:14px;background:#fff;text-align:center}' +
      '#gate input:focus{outline:4px solid #2F5F98;outline-offset:2px}' +
      '#gate button{margin-top:14px;width:100%;min-height:58px;border:0;border-radius:999px;background:#5F8B78;color:#fff;font:inherit;font-size:1.25rem;font-weight:700;cursor:pointer}' +
      '#gate .err{min-height:1.4em;margin:10px 0 0;color:#B23A3A;font-weight:700}' +
      '#gate .langs{display:flex;gap:6px;justify-content:center;margin:0 0 18px;background:#F1ECE3;border-radius:999px;padding:5px}' +
      '#gate .langs button{margin:0;width:auto;flex:1;min-height:48px;background:transparent;color:#2E3A44;font-size:1.1rem}' +
      '#gate .langs button[aria-pressed=true]{background:#2E3A44;color:#fff}' +
      '</style>' +
      '<form autocomplete="off">' +
      '<div class="lock" aria-hidden="true">🔒</div>' +
      '<h1 id="gT"></h1>' +
      '<div class="langs" role="group" id="gL"><button type="button" data-l="en">English</button><button type="button" data-l="no">Norsk</button></div>' +
      '<p id="gA"></p>' +
      '<label for="gatePw" style="position:absolute;left:-9999px">Password</label>' +
      '<input id="gatePw" type="password" inputmode="text" autocapitalize="off" autocorrect="off" spellcheck="false">' +
      '<button type="submit" id="gO"></button>' +
      '<p class="err" id="gateErr" aria-live="polite"></p>' +
      '</form>';
    document.body.appendChild(g);
    var input = g.querySelector("input");
    function paint() {
      document.getElementById("gT").textContent = t("title");
      document.getElementById("gA").textContent = t("ask");
      document.getElementById("gO").textContent = t("open");
      document.getElementById("gL").setAttribute("aria-label", t("lang"));
      document.getElementById("gateErr").textContent = "";
      g.querySelectorAll(".langs button").forEach(function (b) { b.setAttribute("aria-pressed", String((b.dataset.l === "no") === NO)); });
    }
    g.querySelectorAll(".langs button").forEach(function (b) {
      b.addEventListener("click", function () {
        NO = b.dataset.l === "no";
        try { localStorage.setItem("rc.lang2", NO ? "no" : "en"); } catch (e) {}
        paint(); input.focus();
      });
    });
    paint();
    setTimeout(function () { input.focus(); }, 50);
    g.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (hash(input.value.trim().toLowerCase()) === PASS_HASH) {
        set(PASS_HASH);
        try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}  // ask the browser to keep saved settings
        if (NO !== START_NO || ASK) {                 // re-open the page in the chosen language
          location.replace(location.pathname + location.hash); return;
        }
        g.remove();
        var h = document.getElementById("gate-hide"); if (h) h.remove();
        window.dispatchEvent(new Event("resize"));   // let games re-measure the screen
      } else {
        document.getElementById("gateErr").textContent = t("err");
        input.select();
      }
    });
  }
  if (document.body) show(); else document.addEventListener("DOMContentLoaded", show);
})();
