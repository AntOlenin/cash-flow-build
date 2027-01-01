/* Generated with the exact asset list and content hashes of each release. */
const version = '2d7605b7f07086eb790f889a43489355d787ad5d9036b943c448c8b51fb15a88';
const files = [{"path":"assets/index-CsXj36Kv.css","integrity":"sha256-8MVQ60Klr8FsH+juw6OqBgtR2mMlknDg38Uat5OA0S8="},{"path":"assets/index-D5iWIdVH.js","integrity":"sha256-imBDkVcCyJ6u7kCKncIbtw0ewln6SK/0SRKWhZTrWWU="},{"path":"assets/react-runtime-BLhYO9NN.js","integrity":"sha256-xHuxGqAoi0wd8vi7O6ge5+j+wGXW6e/koBti3h6+BGg="},{"path":"assets/rolldown-runtime-BLXQ4ufn.js","integrity":"sha256-pI3DFKV4+oJve/KpnXTdehRZAh4acj6vRL8pDsDmdtY="},{"path":"icons/apple-touch-icon.png","integrity":"sha256-Z3AqHeBbZIjx2nhxR4YgcqGvxlnItErRqjwX31NdYkI="},{"path":"icons/icon-192.png","integrity":"sha256-YYaY8LyYN+if3XuBxS+v9uDDk6YWJbnimphMe2Y1eWc="},{"path":"icons/icon-512.png","integrity":"sha256-yzVTMA2OQgcGCVRYPS7Pl/FnM9OCYKwWasPnie8t6xU="},{"path":"index.html","integrity":"sha256-U0UXOyZA5/NQKflW0pIFmMKDhEp+d70TO0O1gku+5ss="},{"path":"manifest.webmanifest","integrity":"sha256-vXAV7oM5V5xFfezIfK3B6fKjXod3Qf5qkF5gh3jiABE="}];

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
