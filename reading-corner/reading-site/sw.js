/* AutiBoard service worker.
   - App shell (pages, scripts, styles, icons, sounds) is precached on install
     under a versioned cache name and served cache-first.
   - Everything else (images, data) is network-first, cached as it is viewed.
   - Old caches are deleted on activate.
   VERSION and SHELL are filled in by reading-corner/tools/build_sw.py. */
const VERSION = "ad67f39d";
const SHELL_CACHE = "autiboard-shell-" + VERSION;
const RUNTIME_CACHE = "autiboard-runtime-v1";
const SHELL = [
  // SHELL-START
  "./",
  "app.js",
  "blends.html",
  "color-count.html",
  "colours.html",
  "count-images.html",
  "count-objects.js",
  "count.html",
  "counting.html",
  "first-then-data.js",
  "first-then.html",
  "games.html",
  "gate.js",
  "i-see-data.js",
  "i-see.html",
  "i18n.js",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/icon.svg",
  "index.html",
  "manifest.json",
  "no-text.js",
  "norsk-vocab-data.js",
  "norsk-vocab.html",
  "reading.html",
  "rooms-data.js",
  "rooms-scenes.js",
  "rooms.html",
  "see-say-data.js",
  "see-say-folder.html",
  "see-say.html",
  "shape-objects.js",
  "shapes.html",
  "sing-data.js",
  "sing.html",
  "skill-mapper/assets/index-Cvtfj3Pm.css",
  "skill-mapper/assets/index-D2kSw-Hp.js",
  "skill-mapper/index.html",
  "skill-mapper/",
  "skill-mapper-assessment.json",
  "skill-mapper.html",
  "sounds/correct.mp3",
  "sounds/wrong.mp3",
  "stories.js",
  "story-bear-bee.js",
  "story.html",
  "storybook.html",
  "styles.css",
  "vocab-data.js",
  "vocab.html",
  "voice.html",
  // SHELL-END
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(SHELL_CACHE).then((c) =>
      // add one by one so a single missing file does not break the install
      Promise.all(SHELL.map((u) => c.add(new Request(u, { cache: "reload" })).catch(() => {})))
    )
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => k.startsWith("autiboard-shell-") && k !== SHELL_CACHE || k.startsWith("reading-corner-"))
        .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// the page asks the waiting worker to take over when the user taps "Update"
self.addEventListener("message", (e) => {
  if (e.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;            // fonts etc. go straight to the network

  e.respondWith(
    caches.open(SHELL_CACHE).then((shell) =>
      shell.match(req, { ignoreSearch: true }).then((hit) => {
        if (hit) return hit;                              // cache-first for the app shell
        return fetch(req)                                 // network-first for the rest
          .then((res) => {
            if (res.ok) { const copy = res.clone(); caches.open(RUNTIME_CACHE).then((c) => c.put(req, copy)); }
            return res;
          })
          .catch(() => caches.match(req, { ignoreSearch: true }).then((r) =>
            r || (req.mode === "navigate" ? shell.match("./") : Response.error())));
      })
    )
  );
});
