self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Luôn ưu tiên kết nối mạng để lấy phản hồi AI mới nhất
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});