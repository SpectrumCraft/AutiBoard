/* =====================================================================
   DATA — built-in content lives in data/<name>.json, one file per
   activity. Text is an object keyed by language code:
       "title": { "en": "Clothes", "no": "Klær" }
   English ("en") is the main language and the fallback; Norsk ("no")
   is the second; any other code (e.g. "hi") is optional.
   sw.js precaches data/*.json, so it works offline.
   ===================================================================== */
(function () {
  "use strict";
  window.loadData = function (name) {
    return fetch("data/" + name + ".json").then(function (r) {
      if (!r.ok) throw new Error("data/" + name + ".json: " + r.status);
      return r.json();
    });
  };

  function isLangObj(o) {
    if (!o || typeof o !== "object" || Array.isArray(o) || !("en" in o || "no" in o)) return false;
    for (var k in o) if (!/^(en|no|nb|nn|hi|sv|da|de|fr|es|pl|uk|ar|ur|so)$/.test(k) || typeof o[k] !== "string") return false;
    return true;
  }
  /* localize(data) → a copy where every { en, no, … } text is replaced by the
     text for the current language (falls back to English) */
  window.localize = function (v) {
    if (isLangObj(v)) return window.tx ? window.tx(v) : (v.en || "");
    if (Array.isArray(v)) return v.map(window.localize);
    if (v && typeof v === "object") {
      var o = {};
      for (var k in v) o[k] = window.localize(v[k]);
      return o;
    }
    return v;
  };

  /* shown if a data file cannot be loaded (offline before the first visit) */
  window.dataError = function (err) {
    if (window.console) console.error(err);
    var no = window.LANG === "no";
    var box = document.createElement("div");
    box.setAttribute("role", "alert");
    box.style.cssText = "margin:2rem auto;max-width:28rem;padding:1rem 1.25rem;border-radius:14px;background:#FFF4E5;color:#5B3A00;font:600 1.05rem/1.4 system-ui,sans-serif;text-align:center";
    box.textContent = no ? "Kunne ikke laste innholdet. Sjekk nettet og last inn siden på nytt."
                         : "Could not load this activity. Check the connection and reload the page.";
    document.body.insertBefore(box, document.body.firstChild);
  };
})();
