/* Generated with the exact asset list and content hashes of each release. */
const version = 'f8b2855086626bf4740834553b4d22244217abf735b7dcbd8e8c3154bc497fae';
const files = [{"path":"assets/index-1ZVdaAO_.js","integrity":"sha256-jRJ67lENBQB4JDqslHh+X4pDs26T4qbvioCVsr4Aplk="},{"path":"assets/index-gmCVCyaV.css","integrity":"sha256-NDkwwApK7Jd6iNY1frJTWqVLJMlGv0ObFp+iaKmc7N0="},{"path":"icons/apple-touch-icon.png","integrity":"sha256-FyxctJLNtO4lTioVHS6aROghDZNw5WtxB+F/avk+670="},{"path":"icons/icon-192.png","integrity":"sha256-Q6G6a8Mw9wIm8jHFVIUSqtZ1jryAOvGYAde0g0lqZ3g="},{"path":"icons/icon-512.png","integrity":"sha256-rvNmmTq/HKbCKBjR0hTGVJPuh/pEbnG3MsPjJ2Aad28="},{"path":"index.html","integrity":"sha256-GQV9fvhpc/meSLm6xCl+0qSebuHi5xRF8u14VPBoUlE="},{"path":"manifest.webmanifest","integrity":"sha256-CyCdjAQJFptHw9ArG2oXaR3WYJKONxYEFELnq/lmun8="}];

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
