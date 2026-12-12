/* =====================================================================
   LANGUAGE — English / Norsk switch used by every page.
   The choice is remembered on this device. Switching reloads the page.
   ===================================================================== */
(function () {
  "use strict";
  var KEY = "rc.lang2";
  var lang = "en";
  try { lang = localStorage.getItem(KEY) === "no" ? "no" : "en"; } catch (e) {}

  window.LANG = lang;
  /* L("English", "Norsk") → the text for the current language */
  window.L = function (en, no) { return lang === "no" && no != null && no !== "" ? no : en; };
  /* pick a field: tr(obj, "word") → obj.word_no / obj.no… when Norsk */
  window.tr = function (obj, field) {
    if (!obj) return "";
    if (lang === "no") {
      if (field && obj[field + "No"] != null) return obj[field + "No"];
      if (!field && obj.no != null) return obj.no;
    }
    return field ? obj[field] : obj.en;
  };

  /* text in the current language: tx({ en: "Hello", no: "Hei" }) gives "Hei" when Norsk.
     Falls back to English, so a new language is just a new key in the data. */
  window.tx = function (o, l) {
    if (o == null) return "";
    if (typeof o !== "object") return String(o);
    l = l || lang;
    return o[l] != null && o[l] !== "" ? o[l] : (o.en || "");
  };
  /* built-in content lives in data/<name>.json (precached for offline by sw.js) */
  window.loadData = function (name) {
    return fetch("data/" + name + ".json").then(function (r) {
      if (!r.ok) throw new Error("data/" + name + ".json: " + r.status);
      return r.json();
    });
  };

  /* ---------- speech: pick the most natural voice on this device ----------
     A grown-up can choose a voice and speed on voice.html (saved as
     rc.voice.en / rc.voice.no and rc.rate). Otherwise the best-sounding
     installed voice is picked: Premium > Enhanced / Natural / Neural >
     Google > others. Robotic and novelty voices are never picked.          */
  window.VOICE_LANG = lang === "no" ? "nb-NO" : "en-IN";
  var NOVELTY = /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|wobble|zarvox|pipe organ|fred|junior|ralph|kathy|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley)\b/i;
  function isLang(v, l) { return l === "no" ? /^(nb|no|nn)([-_]|$)/i.test(v.lang) : /^en([-_]|$)/i.test(v.lang); }
  function score(v, l) {
    var n = v.name, s = 0;
    if (NOVELTY.test(n) || /espeak|compact/i.test(n)) return -1000;
    if (/premium/i.test(n)) s += 120;
    if (/enhanced|natural|neural|online/i.test(n)) s += 90;
    if (/google/i.test(n)) s += 50;
    if (/siri/i.test(n)) s += 60;
    if (l === "en") {
      if (/^en[-_]IN/i.test(v.lang)) s += 25;                    // Indian English first
      else if (/^en[-_](GB|AU|IE)/i.test(v.lang)) s += 15;
      else if (/^en[-_]US/i.test(v.lang)) s += 12;
      if (/\b(isha|veena|ava|zoe|samantha|serena|kate|karen|moira|allison|susan|aria|jenny|sonia|neerja|libby)\b/i.test(n)) s += 10;
    } else {
      if (/^nb/i.test(v.lang)) s += 15;
      if (/\b(nora|pernille|iselin|finn|henrik)\b/i.test(n)) s += 10;
    }
    if (v.localService === false) s += 5;                          // network voices usually sound better
    return s;
  }
  window.voiceList = function (l) {
    var synth = window.speechSynthesis;
    var v = synth ? (synth.getVoices() || []) : [];
    return v.filter(function (x) { return isLang(x, l); })
            .sort(function (a, b) { return score(b, l) - score(a, l); })
            .filter(function (x) { return score(x, l) > -1000; });
  };
  window.bestVoice = function (l) {
    l = l || lang;
    var list = window.voiceList(l), saved = null;
    try { saved = localStorage.getItem("rc.voice." + l); } catch (e) {}
    if (saved) for (var k = 0; k < list.length; k++) if (list[k].name === saved) return list[k];
    return list[0] || null;
  };
  /* setVoice(utterance)          → voice for the chosen language
     setVoice(utterance, "en")    → English voice even when Norsk is chosen */
  window.setVoice = function (u, l) {
    l = l || lang;
    u.lang = l === "no" ? "nb-NO" : "en-IN";
    var v = window.bestVoice(l);
    if (v) { u.voice = v; u.lang = v.lang; }
    u.pitch = 1;
  };
  /* a calmer, more natural default speed (pages slow it down from this) */
  try { if (localStorage.getItem("rc.rate") === null) localStorage.setItem("rc.rate", "0.9"); } catch (e) {}
  if (window.speechSynthesis) { try { window.speechSynthesis.getVoices(); } catch (e) {} }

  document.documentElement.lang = lang === "no" ? "nb" : "en";

  /* ---------- the toggle (put <div data-lang-toggle></div> where it should appear) ---------- */
  var css =
    ".lang-toggle{display:inline-flex;flex:none;background:#fff;border:2px solid #DCE3F5;border-radius:999px;padding:3px;gap:2px}" +
    ".lang-toggle button{border:0;background:transparent;border-radius:999px;padding:7px 12px;min-height:40px;font:inherit;font-weight:700;font-size:.95rem;color:#5B6684;cursor:pointer}" +
    ".lang-toggle button[aria-pressed=true]{background:#1F2A44;color:#fff}" +
    ".lang-toggle .s{display:none}" +
    "@media (max-width:600px){.lang-toggle .l{display:none}.lang-toggle .s{display:inline}.lang-toggle button{padding:6px 9px}}";
  function mount() {
    if (!document.getElementById("lang-toggle-css")) {
      var st = document.createElement("style"); st.id = "lang-toggle-css"; st.textContent = css; document.head.appendChild(st);
    }
    document.querySelectorAll("[data-lang-toggle]").forEach(function (box) {
      if (box.dataset.ready) return; box.dataset.ready = "1";
      box.className = (box.className ? box.className + " " : "") + "lang-toggle";
      box.setAttribute("role", "group"); box.setAttribute("aria-label", "Language / Språk");
      [["en", "English", "EN"], ["no", "Norsk", "NO"]].forEach(function (o) {
        var b = document.createElement("button");
        b.type = "button"; b.setAttribute("aria-pressed", String(o[0] === lang));
        b.innerHTML = '<span class="l">' + o[1] + '</span><span class="s">' + o[2] + '</span>';
        b.setAttribute("aria-label", o[1]);
        b.addEventListener("click", function () {
          if (o[0] === lang) return;
          try { localStorage.setItem(KEY, o[0]); } catch (e) {}
          if (window.speechSynthesis) try { window.speechSynthesis.cancel(); } catch (e) {}
          location.reload();
        });
        box.appendChild(b);
      });
    });
    /* simple static text: <span data-en="Hello" data-no="Hei"></span> */
    if (lang === "no") document.querySelectorAll("[data-no]").forEach(function (n) { n.textContent = n.getAttribute("data-no"); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
