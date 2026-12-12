/* =====================================================================
   TWO MODES on the home page (index.html).
   - Grown-up home: tabs Today, Progress, Activities, Family.
   - Child mode: the picture grid only. Leaving it takes a 3-second hold
     on the lock and a grown-up question, so a child can't wander into
     settings. The mode is remembered on this device (ab.mode), so an
     iPad left in child mode opens in child mode.
   app.js still runs the grid and the story player; this file only shows
   one mode or the other (body.mode-grown / body.mode-child).
   ===================================================================== */
(function () {
  "use strict";
  var KEY = "ab.mode", TAB = "ab.tab", HOLD_MS = 3000;
  var $ = function (id) { return document.getElementById(id); };
  var L = window.L || function (en) { return en; };
  var tx = window.tx || function (o) { return o && o.en || ""; };
  function get(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  var ME = null;          // /api/me (null offline): role and what this person may do
  var child = "";         // the child's first name

  /* ---------- switching ---------- */
  function setMode(m) {
    put(KEY, m);
    document.body.classList.toggle("mode-child", m === "child");
    document.body.classList.toggle("mode-grown", m !== "child");
    $("grown").hidden = m === "child";
    if (m === "child") window.scrollTo(0, 0);
  }
  function startChild(storyId) {
    setMode("child");
    if (storyId) {                                   // app.js opens a story on popstate
      history.pushState({ id: storyId }, "", "#" + storyId);
      window.dispatchEvent(new PopStateEvent("popstate", { state: { id: storyId } }));
    }
  }
  function openActivity(a) {
    if (a.link) { setMode("child"); location.href = a.link; } else startChild(a.id);
  }

  /* ---------- leaving child mode: hold, then a grown-up question ---------- */
  var holdTimer = null, answer = 0;
  var hold = $("exitHold");
  hold.setAttribute("aria-label", L("Grown-ups: hold for 3 seconds to leave child mode", "Voksne: hold inne i 3 sekunder for å gå ut av barnemodus"));
  hold.title = L("Grown-ups: hold 3 s", "Voksne: hold 3 s");
  function cancelHold() { clearTimeout(holdTimer); holdTimer = null; hold.classList.remove("holding"); }
  hold.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    hold.classList.add("holding");
    holdTimer = setTimeout(function () { cancelHold(); askGrownUp(); }, HOLD_MS);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach(function (t) { hold.addEventListener(t, cancelHold); });
  hold.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  hold.addEventListener("click", function (e) { if (e.detail === 0) askGrownUp(); });   // keyboard: go straight to the question
  function askGrownUp() {
    var a = 3 + Math.floor(Math.random() * 7), b = 2 + Math.floor(Math.random() * 8);
    answer = a + b;
    var opts = [answer], d = [-3, -2, -1, 1, 2, 3];
    while (opts.length < 4) { var o = answer + d[Math.floor(Math.random() * d.length)]; if (opts.indexOf(o) < 0) opts.push(o); }
    opts.sort(function () { return Math.random() - 0.5; });
    $("gateT").textContent = L("For grown-ups", "For voksne");
    $("gateQ").textContent = a + " + " + b + " = ?";
    var box = $("gateOpts"); box.textContent = "";
    opts.forEach(function (n) {
      var btn = el("button", "g-btn plain", String(n)); btn.type = "button";
      btn.addEventListener("click", function () {
        if (n === answer) { $("gate").hidden = true; setMode("grown"); showTab("today"); }
        else askGrownUp();
      });
      box.appendChild(btn);
    });
    $("gateCancel").textContent = L("Back to activities", "Tilbake til aktivitetene");
    $("gate").hidden = false;
    box.firstChild.focus();
  }
  $("gateCancel").addEventListener("click", function () { $("gate").hidden = true; hold.focus(); });

  /* ---------- tabs ---------- */
  var TABS = [
    ["today", "☀️", L("Today", "I dag")],
    ["progress", "📈", L("Progress", "Fremgang")],
    ["activities", "🧩", L("Activities", "Aktiviteter")],
    ["family", "👪", L("Family", "Familie")],
  ];
  TABS.forEach(function (t) {
    var b = $("tb-" + t[0]); b.textContent = "";
    var i = el("span", "g-ic", t[1]); i.setAttribute("aria-hidden", "true");
    b.appendChild(i); b.appendChild(el("span", "", t[2]));
    b.addEventListener("click", function () { showTab(t[0]); });
  });
  function showTab(name) {
    TABS.forEach(function (t) {
      $("tab-" + t[0]).hidden = t[0] !== name;
      $("tb-" + t[0]).setAttribute("aria-current", t[0] === name ? "page" : "false");
    });
    try { sessionStorage.setItem(TAB, name); } catch (e) {}
    window.scrollTo(0, 0);
  }

  function card(parent, title, text) {
    var c = el("div", "g-card");
    if (title) c.appendChild(el("h2", "", title));
    if (text) c.appendChild(el("p", "", text));
    parent.appendChild(c);
    return c;
  }
  function linkBtn(parent, href, text, plain) {
    var a = el("a", "g-btn" + (plain ? " plain" : ""), text); a.href = href; parent.appendChild(a); return a;
  }
  var can = function (k) { return !ME || !ME.can || ME.can[k]; };        // offline: show everything; the server still checks

  function renderToday() {
    var p = $("tab-today"); p.textContent = "";
    var start = el("button", "g-btn big", child ? L("Start activities with " + child, "Start aktiviteter med " + child) : L("Start activities", "Start aktiviteter"));
    start.type = "button";
    start.addEventListener("click", function () { startChild(); });
    var c = card(p, L("Ready when you are", "Klar når dere er"),
      L("Child mode shows only the picture activities. To come back here, hold the lock in the corner for 3 seconds.",
        "Barnemodus viser bare bildeaktivitetene. For å komme tilbake hit, hold inne låsen i hjørnet i 3 sekunder."));
    c.appendChild(start);
    card(p, L("Today's plan", "Dagens plan"),
      L("Soon AutiBoard will suggest a short plan for each day, based on your check-ins. Until then, choose any activity in Activities.",
        "Snart foreslår AutiBoard en kort plan for hver dag, basert på kartleggingene deres. Til da kan dere velge hvilken som helst aktivitet under Aktiviteter."));
    card(p, L("Check-ins every 8 weeks", "Kartlegging hver 8. uke"),
      L("A check-in is a few everyday questions about how your child is doing. They are coming next.",
        "En kartlegging er noen hverdagsspørsmål om hvordan barnet har det. De kommer snart."));
  }

  function renderProgress() {
    var p = $("tab-progress"); p.textContent = "";
    if (!can("seeProgress") && !can("editChild")) {
      card(p, L("Progress", "Fremgang"), L("A parent can let you see progress from their account page.", "En forelder kan gi deg tilgang til fremgang fra kontosiden sin."));
      return;
    }
    card(p, L("Progress over time", "Fremgang over tid"),
      L("After the first check-in, this shows a chart of your child across eight areas, and how it changes from one check-in to the next.",
        "Etter den første kartleggingen viser denne et diagram over barnet innen åtte områder, og hvordan det endrer seg fra gang til gang."));
    if (can("editChild")) {
      var c = card(p, L("Skill Mapper (old)", "Skill Mapper (gammel)"),
        L("The old Skill Mapper still works until check-ins replace it.", "Den gamle Skill Mapper virker fortsatt til kartleggingene erstatter den."));
      linkBtn(c, "skill-mapper/", L("Open Skill Mapper", "Åpne Skill Mapper"), true);
    }
  }

  function renderActivities(stories, fw) {
    var p = $("tab-activities"); p.textContent = "";
    p.appendChild(el("p", "g-lead", L("Grouped by what they build. The name your child sees is shown under each one.",
      "Gruppert etter hva de bygger. Navnet barnet ser, står under hver aktivitet.")));
    var skills = {}, groups = [];
    (fw && fw.dimensions || []).forEach(function (d) {
      var g = { d: d, items: [] }; groups.push(g);
      d.skills.forEach(function (s) { skills[s.id] = { s: s, g: g }; });
    });
    var other = { d: { title: { en: "Other", no: "Annet" } }, items: [] };
    stories.forEach(function (a) {
      var first = (a.skills || []).filter(function (id) { return skills[id]; })[0];
      (first ? skills[first].g : other).items.push(a);
    });
    groups.concat([other]).forEach(function (g) {
      if (!g.items.length) return;
      p.appendChild(el("h2", "g-group", tx(g.d.title)));
      var ul = el("ul", "g-list");
      g.items.forEach(function (a) {
        var li = el("li", "g-act");
        var cov = el("span", "g-cover"); cov.setAttribute("aria-hidden", "true");
        if (a.coverImg) { var im = el("img"); im.src = a.coverImg; im.alt = ""; cov.appendChild(im); } else cov.textContent = a.cover || "📖";
        var body = el("div", "g-body");
        body.appendChild(el("b", "", tx(a.goal) || tx(a.title)));
        body.appendChild(el("span", "g-muted", L("Child sees: ", "Barnet ser: ") + tx(a.title)));
        var tags = (a.skills || []).filter(function (id) { return skills[id]; })
          .map(function (id) { return tx(skills[id].s.title); });
        if (tags.length) body.appendChild(el("span", "g-tags", tags.join(" · ")));
        var go = el("button", "g-btn small", L("Open", "Åpne")); go.type = "button";
        go.setAttribute("aria-label", L("Open ", "Åpne ") + tx(a.title) + L(" in child mode", " i barnemodus"));
        go.addEventListener("click", function () { openActivity(a); });
        li.appendChild(cov); li.appendChild(body); li.appendChild(go);
        ul.appendChild(li);
      });
      p.appendChild(ul);
    });
  }

  function renderFamily() {
    var p = $("tab-family"); p.textContent = "";
    var c = card(p, L("Account and people", "Konto og personer"),
      can("managePeople") ? L("Invite the other parent or a caregiver, and choose what they can see.", "Inviter den andre forelderen eller en omsorgsperson, og velg hva de kan se.")
        : L("Your account, consent and data.", "Kontoen din, samtykke og data."));
    linkBtn(c, "account", L("Open account", "Åpne konto"), true);
    c = card(p, L("Voice", "Stemme"), L("Choose the reading voice and speed on this device.", "Velg opplesningsstemme og hastighet på denne enheten."));
    linkBtn(c, "voice.html", L("Voice settings", "Stemmeinnstillinger"), true);
    c = card(p, L("Language", "Språk"), null);
    var row = el("div", "g-row");
    [["en", "English"], ["no", "Norsk"]].forEach(function (l) {
      var b = el("button", "g-btn plain", l[1]); b.type = "button";
      b.setAttribute("aria-pressed", String((window.LANG || "en") === l[0]));
      b.addEventListener("click", function () { put("rc.lang2", l[0]); location.reload(); });
      row.appendChild(b);
    });
    c.appendChild(row);
    card(p, L("Locking the iPad to AutiBoard", "Låse iPaden til AutiBoard"),
      L("For extra safety, turn on Guided Access (Settings, Accessibility, Guided Access) and triple-click the side button while AutiBoard is open.",
        "For ekstra trygghet kan du slå på Veiledet tilgang (Innstillinger, Tilgjengelighet, Veiledet tilgang) og trykke tre ganger på sideknappen mens AutiBoard er åpen."));
  }

  function renderHello() {
    $("gHello").textContent = ME && ME.role === "caregiver"
      ? L("Caregiver", "Omsorgsperson") + (child ? " · " + child : "")
      : (child ? L("Grown-up home · " + child, "Voksensiden · " + child) : L("Grown-up home", "Voksensiden"));
  }

  /* ---------- start ---------- */
  setMode(get(KEY, "grown"));
  var startTab = "today"; try { startTab = sessionStorage.getItem(TAB) || "today"; } catch (e) {}
  showTab(startTab);
  renderToday(); renderProgress(); renderFamily(); renderHello();

  var meP = fetch("api/me", { credentials: "same-origin" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  var profP = window.loadProfile ? window.loadProfile() : Promise.resolve({});
  Promise.all([meP, profP]).then(function (r) {
    ME = r[0]; child = (r[1] && r[1].child && r[1].child.name) || "";
    renderToday(); renderProgress(); renderFamily(); renderHello();
  });
  if (window.loadData) {
    Promise.all([window.loadData("stories"), window.loadData("framework").catch(function () { return null; })])
      .then(function (r) { renderActivities(r[0], r[1]); })
      .catch(function () { $("tab-activities").textContent = L("Could not load the activities. Check the connection and reload.", "Kunne ikke laste aktivitetene. Sjekk nettet og last inn på nytt."); });
  }
})();
