"use strict";

const CACHE_NAME = "lernstein-v26";
const PHOTO_CACHE_NAME = "lernstein-photo-pack-v1";
const BASE_URL = self.registration.scope;
const CRYSTAL_SYSTEM_IMAGES = [
  "assets/crystal-systems/actinolite.gif",
  "assets/crystal-systems/adamite.gif",
  "assets/crystal-systems/aenigmatite.gif",
  "assets/crystal-systems/afghanite.gif",
  "assets/crystal-systems/garnet.gif",
  "assets/crystal-systems/quartz-prismatic.gif",
  "assets/crystal-systems/anatase.gif",
];
const CORE_FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./state.js",
  "./timed-quiz.js",
  "./manifest.webmanifest",
  "./version.json",
  "./assets/icon.png",
  "./assets/icon.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/apple-touch-icon.png",
  "./assets/crystal-guide.svg",
  "./assets/expedition-trail.svg",
  "./assets/found-seal.svg",
  "./assets/mit/tabler/route.svg",
  "./assets/mit/tabler/diamond.svg",
  "./assets/mit/tabler/bookmark.svg",
  "./assets/mit/tabler/check.svg",
  "./assets/mit/tabler/circle-x.svg",
  "./assets/mit/tabler/LICENSE",
  "./assets/mit/tabler/ATTRIBUTION.txt",
  "./data/gemstones.json",
  "./data/sensitivity-table.json",
  "./data/workshop-sensitivity-pdf.json",
];

async function tellClients(message) {
  const windows = await self.clients.matchAll({ includeUncontrolled: true, type: "window" });
  windows.forEach((client) => client.postMessage(message));
}

async function readGemstones() {
  const response = await fetch(new URL("./data/gemstones.json", BASE_URL));
  if (!response.ok) throw new Error(`Gemstone data request failed: ${response.status}`);
  const gems = await response.json();
  if (!Array.isArray(gems)) throw new Error("Gemstone data is not a list");
  return gems;
}

async function readAdditionalImages() {
  const gems = await readGemstones();
  return [...new Set(gems.flatMap((gem) =>
    (gem.gallery || [])
      .filter((image) => image.available && image.path)
      .map((image) => image.path)))];
}

async function precacheImages(reportProgress) {
  const cache = await caches.open(CACHE_NAME);
  const gems = await readGemstones();
  const images = [...new Set([...gems.map((gem) => gem.image).filter(Boolean), ...CRYSTAL_SYSTEM_IMAGES])];
  const missing = [];
  let cachedImages = 0;
  let completedImages = 0;
  const batchSize = 8;
  await reportProgress?.({ completedImages, totalImages: images.length });

  for (let start = 0; start < images.length; start += batchSize) {
    const batch = images.slice(start, start + batchSize);
    const results = await Promise.allSettled(batch.map(async (image) => {
      const url = new URL(`./${image}`, BASE_URL);
      if (await cache.match(url)) return;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Image request failed: ${response.status}`);
      await cache.put(url, response);
    }));
    results.forEach((result, index) => {
      if (result.status === "fulfilled") cachedImages += 1;
      else missing.push(batch[index]);
    });
    completedImages += batch.length;
    await reportProgress?.({ completedImages, totalImages: images.length });
    await tellClients({
      type: "OFFLINE_CACHE_PROGRESS",
      cachedImages,
      completedImages,
      totalImages: images.length,
      missing: missing.length,
    });
  }

  await tellClients({
    type: "OFFLINE_CACHE_STATUS",
    cachedImages,
    totalImages: images.length,
    missing: missing.length,
  });
  return { cachedImages, totalImages: images.length, missing };
}

async function precachePhotoPack() {
  const cache = await caches.open(PHOTO_CACHE_NAME);
  const images = await readAdditionalImages();
  const missing = [];
  let cachedImages = 0;
  const batchSize = 6;

  for (let start = 0; start < images.length; start += batchSize) {
    const batch = images.slice(start, start + batchSize);
    const results = await Promise.allSettled(batch.map(async (image) => {
      const url = new URL(`./${image}`, BASE_URL);
      if (await cache.match(url)) return;
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Image request failed: ${response.status}`);
      await cache.put(url, response);
    }));
    results.forEach((result, index) => {
      if (result.status === "fulfilled") cachedImages += 1;
      else missing.push(batch[index]);
    });
    await tellClients({
      type: "PHOTO_PACK_PROGRESS",
      cachedImages,
      totalImages: images.length,
      missing: missing.length,
    });
  }

  await tellClients({
    type: "PHOTO_PACK_STATUS",
    cachedImages,
    totalImages: images.length,
    missing: missing.length,
  });
  return { cachedImages, totalImages: images.length, missing };
}

async function checkPhotoPack() {
  const cache = await caches.open(PHOTO_CACHE_NAME);
  const images = await readAdditionalImages();
  let cachedImages = 0;
  for (const [index, image] of images.entries()) {
    if (await cache.match(new URL(`./${image}`, BASE_URL))) cachedImages += 1;
    const completedImages = index + 1;
    if (completedImages % 24 === 0 || completedImages === images.length) {
      await tellClients({
        type: "PHOTO_PACK_CHECK_PROGRESS",
        cachedImages,
        completedImages,
        totalImages: images.length,
      });
    }
  }
  await tellClients({
    type: "PHOTO_PACK_STATUS",
    cachedImages,
    totalImages: images.length,
    missing: images.length - cachedImages,
  });
}

async function checkCache() {
  const cache = await caches.open(CACHE_NAME);
  const gems = await readGemstones();
  const images = [...new Set([...gems.map((gem) => gem.image).filter(Boolean), ...CRYSTAL_SYSTEM_IMAGES])];
  let cachedImages = 0;
  for (const [index, image] of images.entries()) {
    if (await cache.match(new URL(`./${image}`, BASE_URL))) cachedImages += 1;
    const completedImages = index + 1;
    if (completedImages % 16 === 0 || completedImages === images.length) {
      await tellClients({
        type: "OFFLINE_CACHE_PROGRESS",
        cachedImages,
        completedImages,
        totalImages: images.length,
      });
    }
  }
  await tellClients({
    type: "OFFLINE_CACHE_STATUS",
    cachedImages,
    completedImages: images.length,
    totalImages: images.length,
    missing: images.length - cachedImages,
  });
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_FILES.map((path) => new URL(path, BASE_URL)));
    await precacheImages(({ completedImages, totalImages }) => tellClients({
      type: "APP_UPDATE_PROGRESS",
      completed: CORE_FILES.length + completedImages,
      total: CORE_FILES.length + totalImages,
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith("lernstein-")
        && name !== CACHE_NAME
        && name !== PHOTO_CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
    await checkCache();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "CHECK_CACHE") {
    event.waitUntil(checkCache());
  } else if (event.data?.type === "PRECACHE_IMAGES") {
    event.waitUntil(precacheImages());
  } else if (event.data?.type === "CHECK_PHOTO_PACK") {
    event.waitUntil(checkPhotoPack());
  } else if (event.data?.type === "DOWNLOAD_PHOTO_PACK") {
    event.waitUntil(precachePhotoPack().catch(async (error) => {
      console.error("Could not cache the optional gemstone photo pack:", error);
      await tellClients({ type: "PHOTO_PACK_ERROR" });
    }));
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const networkFirst = request.mode === "navigate"
      || ["/index.html", "/app.js", "/state.js", "/styles.css", "/manifest.webmanifest", "/service-worker.js", "/version.json"]
        .some((path) => url.pathname.endsWith(path));

    if (networkFirst) {
      try {
        const response = url.pathname.endsWith("/version.json")
          ? await fetch(request, { cache: "no-store" })
          : await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch (error) {
        if (url.pathname.endsWith("/version.json")) throw error;
        const cached = await cache.match(request);
        if (cached) return cached;
      }
    }

    const cached = await cache.match(request);
    if (cached) return cached;

    const photoCache = await caches.open(PHOTO_CACHE_NAME);
    const cachedPhoto = await photoCache.match(request);
    if (cachedPhoto) return cachedPhoto;

    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic") await cache.put(request, response.clone());
      return response;
    } catch (error) {
      if (request.mode === "navigate") {
        const index = await cache.match(new URL("./index.html", BASE_URL));
        if (index) return index;
      }
      throw error;
    }
  })());
});
