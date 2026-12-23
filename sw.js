// Belajar Al-Qur'an — service worker untuk mode offline (PWA).
// File ini harus berada di folder yang sama dengan index.html
// (root repository GitHub Pages) agar bisa mengendalikan halaman.
var SHELL_CACHE = "mengaji-shell-v2";
var RUNTIME_CACHE = "mengaji-runtime-v2";
var AUDIO_CACHE = "mengaji-audio-v1"; // sama dengan cache audio di halaman
var SHELL_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(function (cache) {
      // addAll gagal total bila satu file 404, jadi simpan satu per satu.
      return Promise.all(SHELL_FILES.map(function (url) {
        return cache.add(url).catch(function () { /* abaikan file yang belum ada */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== SHELL_CACHE && key !== RUNTIME_CACHE && key !== AUDIO_CACHE) {
          return caches.delete(key);
        }
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function cacheFirst(request, cacheName) {
  return caches.open(cacheName).then(function (cache) {
    return cache.match(request, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      return fetch(request).then(function (response) {
        if (response && (response.ok || response.type === "opaque")) {
          cache.put(request, response.clone());
        }
        return response;
      });
    });
  });
}

function staleWhileRevalidate(request, cacheName) {
  return caches.open(cacheName).then(function (cache) {
    return cache.match(request).then(function (cached) {
      var network = fetch(request).then(function (response) {
        if (response && response.ok) cache.put(request, response.clone());
        return response;
      }).catch(function () { return cached; });
      return cached || network;
    });
  });
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);

  // Navigasi halaman: utamakan jaringan agar versi terbaru tampil,
  // jatuh ke salinan tersimpan saat offline.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(function (response) {
        var copy = response.clone();
        caches.open(SHELL_CACHE).then(function (cache) {
          cache.put("./index.html", copy);
        });
        return response;
      }).catch(function () {
        return caches.match("./index.html", { ignoreSearch: true }).then(function (cached) {
          return cached || caches.match("./", { ignoreSearch: true });
        });
      })
    );
    return;
  }

  // Audio bacaan per ayat: dari penyimpanan perangkat bila sudah diunduh.
  if (url.hostname === "everyayah.com") {
    event.respondWith(cacheFirst(request, AUDIO_CACHE));
    return;
  }

  // Teks Al-Qur'an dari API (cadangan; teks utama sudah tertanam di halaman).
  if (url.hostname === "api.alquran.cloud") {
    event.respondWith(cacheFirst(request, RUNTIME_CACHE));
    return;
  }

  // Font Google: simpan agar tampilan tetap sama saat offline.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(staleWhileRevalidate(request, RUNTIME_CACHE));
    return;
  }

  // File satu domain (ikon, manifest, dll).
  if (url.origin === self.location.origin) {
    event.respondWith(staleWhileRevalidate(request, SHELL_CACHE));
  }
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});
