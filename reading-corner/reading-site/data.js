/* =====================================================================
   DATA — built-in content lives in data/<name>.json, one file per
   activity. Text is an object keyed by language code:
       "title": { "en": "Clothes", "no": "Klær" }
   English ("en") is the main language and the fallback; Norsk ("no")
   is the second; any other code (e.g. "hi") is optional.
   Family content (child's name, family photos) comes from the parent's
   account: /api/profile and /api/vocab (see worker/index.js).
   sw.js precaches data/*.json, so it works offline.
   ===================================================================== */
(function () {
  "use strict";
  function getJSON(path) {
    var url = path.charAt(0) === "/" ? path : "data/" + path;   // "/api/…" = account data
    return fetch(url, { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error(url + ": " + r.status);
      return r.json();
    });
  }

  /* /api/profile: this family's child and content packs.
     { "child": { "name": "…" }, "packs": { "vocab": "/api/vocab" } }
     "{child}" in any text is replaced by the child's name. */
  var profileP = null;
  window.loadProfile = function () {
    if (!profileP) profileP = getJSON("/api/profile")
      .catch(function () { return {}; })
      .then(function (p) {
        p.child = p.child || {}; p.child.name = p.child.name || ""; p.packs = p.packs || {};
        window.PROFILE = p;
        return p;
      });
    return profileP;
  };
  function withChild(v, name) {
    if (typeof v === "string") return v.indexOf("{child}") < 0 ? v : v.split("{child}").join(name);
    if (Array.isArray(v)) return v.map(function (x) { return withChild(x, name); });
    if (v && typeof v === "object") { var o = {}; for (var k in v) o[k] = withChild(v[k], name); return o; }
    return v;
  }
  /* a family pack adds items to a shared list: { "before": "<id>", "items": [ … ] } */
  function addPack(list, pack) {
    if (!Array.isArray(list) || !pack || !Array.isArray(pack.items)) return list;
    var at = list.length;
    if (pack.before) list.forEach(function (x, k) { if (x && x.id === pack.before && at === list.length) at = k; });
    return list.slice(0, at).concat(pack.items, list.slice(at));
  }

  /* loadData("vocab") → data/vocab.json + the family's vocab pack, with {child} filled in */
  window.loadData = function (name) {
    return window.loadProfile().then(function (prof) {
      var base = getJSON(name + ".json");
      var pack = prof.packs[name] ? getJSON(prof.packs[name]).catch(function () { return null; }) : null;
      return Promise.all([base, pack]).then(function (r) {
        return withChild(r[1] ? addPack(r[0], r[1]) : r[0], prof.child.name);
      });
    });
  };

  /* static text: <span data-child>Hi {child}</span> (text, data-no and placeholder) */
  function fillChild() {
    window.loadProfile().then(function (prof) {
      document.querySelectorAll("[data-child]").forEach(function (n) {
        ["placeholder", "data-no", "data-en"].forEach(function (a) {
          if (n.hasAttribute(a)) n.setAttribute(a, withChild(n.getAttribute(a), prof.child.name));
        });
        if (n.children.length === 0) n.textContent = withChild(n.textContent, prof.child.name);
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fillChild); else fillChild();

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
