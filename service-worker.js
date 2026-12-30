/* Generated with the exact asset list and content hashes of each release. */
const version = '23b624dffe1ec6a31d7c1b0943eead4c8ed0473e8cbb5931b5dc8276a8a22e82';
const files = [{"path":"assets/index-B_podiCU.js","integrity":"sha256-8tGgA/PVLHlceao0kymYe8PrhXukabjYVSu2WGZa1fo="},{"path":"assets/index-CQbi3gK7.css","integrity":"sha256-8BaivESPP/wyUiaeVltzem/6rxRSZ4eKeLJO4yMnjgc="},{"path":"icons/apple-touch-icon.png","integrity":"sha256-Z3AqHeBbZIjx2nhxR4YgcqGvxlnItErRqjwX31NdYkI="},{"path":"icons/icon-192.png","integrity":"sha256-YYaY8LyYN+if3XuBxS+v9uDDk6YWJbnimphMe2Y1eWc="},{"path":"icons/icon-512.png","integrity":"sha256-yzVTMA2OQgcGCVRYPS7Pl/FnM9OCYKwWasPnie8t6xU="},{"path":"index.html","integrity":"sha256-uRG2qWgrXFH3j6U3OnOUyS9M8AijV5JeT2atCxIu3dA="},{"path":"manifest.webmanifest","integrity":"sha256-1/XeWPH1zsWOQ/AIzzkP9zqTQqmz9FYBFTAxdtevpgE="}];

const scope = new URL(self.registration.scope);
const cachePrefix = `cash-flow-shell:${scope.href}:`;
const cacheName = cachePrefix + version;
const entryUrl = new URL('index.html', scope).href;
const urls = new Map(
  files.map(({ path, integrity }) => [new URL(path, scope).href, integrity]),
);

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    // Do not install a partial release, or reuse stale HTTP-cached responses.
    await cache.addAll(Array.from(urls, ([url, integrity]) => new Request(url, {
      cache: 'reload',
      credentials: 'omit',
      mode: 'same-origin',
      integrity,
    })));
  })());
  // Intentionally do not skipWaiting: existing pages keep their complete
  // release until they close, so a new worker never replaces their assets.
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  // Only serve the entry document and the precached, exact public asset URLs.
  // Leave everything else to the network, including other apps on this origin.
  const navigation = request.mode === 'navigate'
    && (request.url === scope.href || request.url === entryUrl);
  const target = navigation ? entryUrl : request.url;
  if (!urls.has(target)) return;

  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(target)) ?? fetch(request);
  })());
});
