/* Generated with the exact asset list and content hashes of each release. */
const version = '36015098c6fbd73974f92835c1dfc9b2fd5336113a96f5e2c6e6de4eaa0e50d4';
const files = [{"path":"assets/index-DFYtC4k-.css","integrity":"sha256-wZTgUyMTysPu8a8MfzlOBC+uAI/jq7YYSgAH3VvX7nI="},{"path":"assets/index-wmbYolzC.js","integrity":"sha256-8tGgA/PVLHlceao0kymYe8PrhXukabjYVSu2WGZa1fo="},{"path":"icons/apple-touch-icon.png","integrity":"sha256-FyxctJLNtO4lTioVHS6aROghDZNw5WtxB+F/avk+670="},{"path":"icons/icon-192.png","integrity":"sha256-Q6G6a8Mw9wIm8jHFVIUSqtZ1jryAOvGYAde0g0lqZ3g="},{"path":"icons/icon-512.png","integrity":"sha256-rvNmmTq/HKbCKBjR0hTGVJPuh/pEbnG3MsPjJ2Aad28="},{"path":"index.html","integrity":"sha256-vk75u2dj7oZuaOdbWj0DUt5miIcF0aGWO+pU1HimH5Y="},{"path":"manifest.webmanifest","integrity":"sha256-CyCdjAQJFptHw9ArG2oXaR3WYJKONxYEFELnq/lmun8="}];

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
