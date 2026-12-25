// Keeps a copy of every file for offline use. Online, the newest file is always used.

const CACHE = "swedish-practice";
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/style.css",
  "icons/icon-192.png",
  "icons/icon-512.png",
  ...["content", "progress", "backup", "speech", "answers", "session", "exercises", "app", "offline"].map(
    (f) => `js/${f}.js`,
  ),
  ...["words", "lessons", "dialogues", "texts", "tasks", "path"].map((f) => `data/${f}.js`),
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith(
    fetch(request, { cache: "no-cache" })
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE).then((cache) => cache.put(request, copy)));
        }
        return response;
      })
      .catch(async () => (await caches.match(request)) || (await caches.match("index.html"))),
  );
});
