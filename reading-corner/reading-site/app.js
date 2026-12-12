(function () {
  "use strict";

  var STORIES = [];   // loaded from data/stories.json at start-up
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* ---------- saved settings (per device) ---------- */
  function load(k, d) { try { var v = localStorage.getItem("rc." + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem("rc." + k, JSON.stringify(v)); } catch (e) {} }

  var state = {
    lang: window.LANG || "en",       // "en" (main) or "no" (Norsk)
    auto: false,                     // never speak on its own; only when a button/picture is tapped
    rate: load("rate", 0.9),
    story: null,
    i: 0,
    q: 0                             // See & Say: 0 = picture, 1..4 = question number
  };

  /* ---------- speech (free, built into the browser) ---------- */
  var synth = window.speechSynthesis;
  var voices = [];
  function pickVoice(code) {
    var exact = voices.filter(function (v) { return v.lang.replace("_", "-").toLowerCase() === code.toLowerCase(); });
    if (exact.length) return exact[0];
    var base = code.split("-")[0];
    var near = voices.filter(function (v) { return v.lang.toLowerCase().indexOf(base) === 0; });
    return near[0] || null;
  }
  function refreshVoices() {
    if (!synth) return;
    voices = synth.getVoices() || [];
  }
  if (synth) { refreshVoices(); synth.onvoiceschanged = refreshVoices; }

  function speak(parts) {
    if (!synth) return;
    synth.cancel();
    var btn = $("#btnSpeak");
    parts.forEach(function (p, idx) {
      if (!p.text) return;
      var u = new SpeechSynthesisUtterance(p.text.replace(/[।…]/g, " "));
      if (window.setVoice) window.setVoice(u, p.lang);
      else { u.lang = p.lang === "no" ? "nb-NO" : "en-IN"; var v = pickVoice(u.lang); if (v) u.voice = v; }
      u.rate = Number(state.rate);
      u.pitch = 1;
      if (idx === 0) u.onstart = function () { btn.classList.add("speaking"); };
      u.onend = u.onerror = function () { if (!synth.speaking) btn.classList.remove("speaking"); };
      synth.speak(u);
    });
  }
  function slideSpeech(s) { return pair(s.text); }
  function stopSpeech() { if (synth) synth.cancel(); $("#btnSpeak").classList.remove("speaking"); }

  /* ---------- helpers ---------- */
  function t(obj) { return window.tx(obj, state.lang); }   // text in the current language
  var L2 = state.lang !== "en";   // second-language text keeps the "hi" style class (see styles.css)
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function countGraphemes(str) {
    if (window.Intl && Intl.Segmenter) return Array.from(new Intl.Segmenter().segment(str)).length;
    return Array.from(str).length;
  }

  /* ---------- library ---------- */
  function renderLibrary() {
    var grid = $("#grid");
    grid.innerHTML = "";
    STORIES.forEach(function (s) {
        var li = el("li");
        var b = el("button", "card");
        b.type = "button";
        var cov = el("span", "cover");
        cov.setAttribute("aria-hidden", "true");
        if (s.coverImg) {
          var ci = el("img"); ci.src = s.coverImg; ci.alt = "";
          cov.appendChild(ci);
        } else {
          cov.textContent = s.cover || (s.slides[0] && s.slides[0].pic) || "📖";
        }
        b.appendChild(cov);
        var title = el("span", "t");
        title.textContent = t(s.title);
        if (L2) title.lang = "nb";
        b.appendChild(title);
        var isSS = s.category === "seesay";
        var nText = s.countLabel ? t(s.countLabel)
          : s.slides.length + (isSS ? (L2 ? " kort" : " cards") : (L2 ? " sider" : " pages"));
        b.appendChild(el("span", "n", nText));
        b.addEventListener("click", function () {
          if (s.link) { location.href = s.link; return; }
          openStory(s.id, 0);
        });
        li.appendChild(b);
        grid.appendChild(li);
      });
  }

  /* ---------- player ---------- */
  function openStory(id, i) {
    var s = STORIES.filter(function (x) { return x.id === id; })[0];
    if (!s) { showLibrary(); return; }
    state.story = s;
    state.i = Math.max(0, Math.min(i || 0, s.slides.length));
    state.q = 0;
    $("#library").hidden = true;
    $("#player").hidden = false;
    $("#pTitle").textContent = t(s.title);
    renderDots();
    renderSlide(true);
    if (location.hash !== "#" + id) history.pushState({ id: id }, "", "#" + id);
  }

  function showLibrary(fromPop) {
    stopSpeech();
    state.story = null;
    $("#player").hidden = true;
    $("#library").hidden = false;
    renderLibrary();
    if (!fromPop && location.hash) history.pushState({}, "", location.pathname);
  }

  function renderDots() {
    var d = $("#dots"); d.innerHTML = "";
    state.story.slides.forEach(function () { d.appendChild(el("li")); });
  }

  function renderSlide(fromUser) {
    var s = state.story, n = s.slides.length, stage = $("#stage");
    stage.innerHTML = "";
    stage.className = "stage";
    $("#qbar").hidden = true; $("#player").classList.remove("cc");
    stopSpeech();

    $$("#dots li").forEach(function (li, k) {
      li.className = k === state.i ? "now" : k < state.i ? "seen" : "";
    });
    $("#btnPrev").disabled = state.i === 0 && state.q === 0;
    $("#btnNext").disabled = state.i >= n;
    $("#btnSpeak").style.visibility = state.i >= n ? "hidden" : "visible";

    if (state.i >= n) { renderDone(stage); return; }

    var sl = s.slides[state.i];
    if (sl.q) { renderSeeSay(stage, sl, fromUser); return; }
    var picBtn = el("button", "slide-pic");
    picBtn.type = "button";
    picBtn.setAttribute("aria-label", "Hear it again");
    if (sl.img) {
      var img = el("img"); img.src = sl.img; img.alt = t(sl.text); picBtn.appendChild(img);
    } else {
      picBtn.textContent = sl.pic || "";
      if (countGraphemes(sl.pic || "") > 2) picBtn.classList.add("multi");
    }
    picBtn.addEventListener("click", function () { speak(slideSpeech(sl)); });
    stage.appendChild(picBtn);

    var words = el("div", "words");
    pair(sl.text).forEach(function (p) {
      var w = el("button", "word" + (L2 ? " hi" : ""), p.text);
      w.type = "button";
      if (L2) w.lang = "nb";
      if (sl.color) w.style.color = sl.color;
      w.addEventListener("click", function () { speak([p]); });
      words.appendChild(w);
    });
    stage.appendChild(words);

    if (state.auto && fromUser) speak(slideSpeech(sl));
  }

  function renderDone(stage) {
    var star = el("div", "done-star", "🌟"); star.setAttribute("aria-hidden", "true");
    stage.appendChild(star);
    var msg = { en: "All done!", no: "Ferdig!" };
    var words = el("div", "words");
    var h = el("div", "word" + (L2 ? " hi" : ""), t(msg)); if (L2) h.lang = "nb";
    words.appendChild(h);
    stage.appendChild(words);

    var actions = el("div", "done-actions");
    var again = el("button", "big-btn", t({ en: "🔁 Read again", no: "🔁 Les igjen" }));
    again.type = "button";
    again.addEventListener("click", function () { state.i = 0; state.q = 0; renderSlide(true); });
    var home = el("button", "big-btn primary", t({ en: "📚 All stories", no: "📚 Til start" }));
    home.type = "button";
    home.addEventListener("click", function () { showLibrary(); });
    actions.appendChild(again); actions.appendChild(home);
    stage.appendChild(actions);

    if (state.auto) speak(pair(msg));
  }

  function go(delta) {
    if (!state.story) return;
    var cur = state.story.slides[state.i];
    var next = state.i + delta;
    if (next < 0 || next > state.story.slides.length) return;
    state.i = next;
    state.q = 0;
    renderSlide(true);
  }

  /* ---------- See & Say cards ---------- */
  function pair(obj) { // [{text, lang}] for the current language
    var text = t(obj);
    return text ? [{ text: text, lang: state.lang }] : [];
  }
  function stepSpeech(sl) {
    if (!sl.q) return slideSpeech(sl);
    var out = [];
    sl.q.forEach(function (qq) { out = out.concat(pair(qq.text)); });
    return out;
  }
  function textBlock(cls, obj) {
    var box = el("div", cls);
    pair(obj).forEach(function (p) {
      var line = el("span", L2 ? "hi" : "en", p.text);
      if (L2) line.lang = "nb";
      box.appendChild(line);
    });
    return box;
  }

  function renderSeeSay(stage, sl, fromUser) {
    stage.classList.add("ss");
    $("#player").classList.add("cc");   // CoComelon: compact controls, big picture
    var card = el("div", "ss-card");

    // picture (falls back to an emoji scene until the photo is added)
    var pic = el("button", "ss-pic");
    if (sl.shape === "tall") pic.classList.add("tall");
    if (sl.shape === "wide") pic.classList.add("wide");
    pic.type = "button";
    pic.setAttribute("aria-label", "Hear the sentence");
    function fallback() {
      pic.innerHTML = "";
      var f = el("span", "ss-fallback", sl.pic || "🖼️");
      f.setAttribute("aria-hidden", "true");
      pic.appendChild(f);
    }
    if (sl.img) {
      var img = el("img"); img.alt = t(sl.text); img.onerror = fallback; img.src = sl.img;
      pic.appendChild(img);
    } else fallback();
    pic.addEventListener("click", function () { speak(pair(sl.text)); });
    card.appendChild(pic);

    // questions go in the sticky bar at the bottom (text only, tap one to hear it)
    var bar = $("#qbar"); bar.innerHTML = "";
    sl.q.forEach(function (qq, k) {
      var q = el("button", "qb-q");
      q.type = "button";
      q.innerHTML = '<span class="qb-n">' + (k + 1) + '</span>';
      q.appendChild(el("span", "qb-t", t(qq.text)));
      q.addEventListener("click", function () { speak(pair(qq.text)); });
      bar.appendChild(q);
    });
    bar.hidden = false;
    bar.scrollLeft = 0;
    stage.appendChild(card);

    if (state.auto && fromUser) speak(pair(sl.text));   // auto-read the sentence only
  }

  /* ---------- events ---------- */
  $("#btnPrev").addEventListener("click", function () { go(-1); });
  $("#btnNext").addEventListener("click", function () { go(1); });
  $("#btnHome").addEventListener("click", function () { showLibrary(); });
  $("#btnSpeak").addEventListener("click", function () {
    if (state.story && state.i < state.story.slides.length) speak(stepSpeech(state.story.slides[state.i]));
  });

  document.addEventListener("keydown", function (e) {
    if (!state.story) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(-1); }
    else if (e.key === "Escape") showLibrary();
  });

  // swipe left / right on the slide area
  (function () {
    var stage = $("#stage"), x0 = null, y0 = null;
    stage.addEventListener("pointerdown", function (e) { x0 = e.clientX; y0 = e.clientY; });
    stage.addEventListener("pointerup", function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
    });
    stage.addEventListener("pointercancel", function () { x0 = null; });
  })();

  window.addEventListener("popstate", function () {
    var id = location.hash.slice(1);
    if (id) openStory(id, 0); else showLibrary(true);
  });

  /* ---------- start ---------- */
  var grid0 = $("#grid");
  grid0.innerHTML = '<li class="loading">' + t({ en: "Loading…", no: "Laster…" }) + "</li>";
  window.loadData("stories").then(function (data) {
    STORIES = data;
    var startId = location.hash.slice(1);
    if (startId && STORIES.some(function (s) { return s.id === startId; })) openStory(startId, 0);
    else renderLibrary();
  }).catch(function () {
    grid0.innerHTML = '<li class="loading">' + t({ en: "Could not load the stories. Check the connection and reload.",
      no: "Kunne ikke laste historiene. Sjekk nettet og last inn på nytt." }) + "</li>";
  });

  // offline support is registered by gate.js on every page
})();
