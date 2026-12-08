/*
 * 构建时由 vite.config.ts 注入本次构建的 ID 与带哈希资源清单。
 * 缓存名绑定构建版本，保证每次发布都会生成全新缓存并清理旧缓存。
 */
const SW_VERSION = 'mxeor870-oj0es1';
const CACHE_NAME = `number-adventure-${SW_VERSION}`;
const HASHED_ASSETS = ["./assets/index-BaWK6Vo7.js","./assets/index-BdsZTXOM.css"];
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './jungle/region1-forest.webp',
  './jungle/region2-waterfall.webp',
  './jungle/region3-swamp.webp',
  './jungle/region4-ruins.webp',
  './jungle/region5-temple.webp',
  './jungle/explorer-girl.webp',
  ...HASHED_ASSETS,
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(CORE_ASSETS);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
      // 只在更新已有页面时通知，首次安装不通知，避免无谓刷新
      const controlled = await self.clients.matchAll({ type: 'window' });
      await self.clients.claim();
      for (const client of controlled) {
        client.postMessage({ type: 'NEW_VERSION', version: SW_VERSION });
      }
    })(),
  );
});

/** 页面导航与首页 HTML 必须走网络，否则老缓存会让用户一直看到旧版本 */
function isPageRequest(request, url) {
  return request.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('/index.html');
}

async function networkFirstPage(request) {
  const isNav = request.mode === 'navigate';
  try {
    // navigate 模式的 Request 不允许设置 cache:no-store，改用 URL 重新发起请求
    const response = await fetch(isNav ? request.url : request, { cache: 'no-store' });
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put('./index.html', response.clone());
    }
    return response;
  } catch {
    const cached = (await caches.match('./index.html')) || (await caches.match(request));
    if (cached) return cached;
    return new Response('<!doctype html><html lang="zh-CN"><body>暂时无法连接，请检查网络后重试。</body></html>', {
      status: 503,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  }
}

/** 带哈希的资源 URL 天然版本化，可安全走缓存优先 */
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response.clone());
  }
  return response;
}

async function networkFirstOther(request) {
  try {
    const response = await fetch(request, { cache: 'no-store' });
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cached = await caches.match(request, { ignoreSearch: true });
    if (cached) return cached;
    return new Response('', { status: 404, statusText: 'Offline' });
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (isPageRequest(request, url)) {
    event.respondWith(networkFirstPage(request));
  } else if (url.pathname.includes('/assets/')) {
    event.respondWith(cacheFirst(request));
  } else {
    event.respondWith(networkFirstOther(request));
  }
});
