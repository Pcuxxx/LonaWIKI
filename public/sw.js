/* LonaRPG: Архив Ноэра — service worker.
 *
 * Навигация: сеть, при ошибке — сохранённая HTML-оболочка.
 * JS/CSS: immutable cache-first, с резервным поиском в кэшах прошлых сборок.
 * Остальная статика: stale-while-revalidate.
 *
 * Значения версии и список ресурсов внедряются после сборки Vite.
 */

const BUILD = "__BUILD__";
const PRECACHE_ASSETS = __PRECACHE_ASSETS__;
const CACHE_PREFIX = "lonawiki--20261224r2";
const VERSION = CACHE_PREFIX + BUILD;
const SHELL = VERSION + "-shell";
const ASSETS = VERSION + "-assets";

const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-512.png",
  "./icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const shellCache = await caches.open(SHELL);

    // Необязательные иконки не должны блокировать установку SW.
    await Promise.all(PRECACHE.map((url) =>
      shellCache.add(new Request(url, { cache: "reload" })).catch(() => undefined)
    ));

    // JS/CSS критичны для React и ленивых разделов. Если хотя бы один
    // файл не загрузился, установка новой версии отменяется: старая
    // рабочая версия SW остаётся активной.
    if (PRECACHE_ASSETS.length) {
      const assetCache = await caches.open(ASSETS);
      await assetCache.addAll(PRECACHE_ASSETS.map((url) =>
        new Request(url, { cache: "reload" })
      ));
    }

    // Не вызываем skipWaiting(): старая вкладка может ещё использовать
    // чанки предыдущей сборки. Новый SW дождётся закрытия старых клиентов.
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const owned = keys.filter((key) => key.startsWith(CACHE_PREFIX));
    const versions = [...new Set(owned.map((key) =>
      key.slice(CACHE_PREFIX.length).replace(/-(?:shell|assets)$/, "")
    ))];
    const previousVersions = versions.filter((version) => version !== BUILD);
    const keepPrevious = new Set(previousVersions.slice(-3));

    // Храним три предыдущих релиза: старые открытые вкладки и их lazy
    // imports не должны терять файлы посреди работы.
    await Promise.all(owned.filter((key) => {
      const version = key.slice(CACHE_PREFIX.length).replace(/-(?:shell|assets)$/, "");
      return version !== BUILD && !keepPrevious.has(version);
    }).map((key) => caches.delete(key)));

    if (self.registration.navigationPreload) {
      await self.registration.navigationPreload.disable();
    }
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data === "skip-waiting") self.skipWaiting();
});

async function cachedNavigationFallback(cache, request) {
  return (
    (await cache.match(request, { ignoreSearch: true })) ||
    (await cache.match("./index.html")) ||
    (await cache.match("./"))
  );
}

async function networkFirstNavigation(request) {
  const cache = await caches.open(SHELL);
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      cache.put(request, response.clone()).catch(() => undefined);
      return response;
    }

    // GitHub Pages/CDN иногда отвечает временным 404/5xx на прямой URL.
    // Вместо показа пустой/ошибочной страницы используем SPA-оболочку.
    const fallback = await cachedNavigationFallback(cache, request);
    return fallback || response;
  } catch {
    const fallback = await cachedNavigationFallback(cache, request);
    if (fallback) return fallback;
    return new Response(
      '<!doctype html><html lang="ru"><meta charset="utf-8"><title>Нет сети</title><body style="background:#171512;color:#e9dfcc;font-family:Georgia,serif;padding:40px"><h1>Нет сети</h1><p>Архив не загружен, а сохранённой копии нет. Откройте сайт один раз с интернетом — дальше карта и разделы будут работать офлайн.</p></body></html>',
      { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } },
    );
  }
}

async function matchPreviousAsset(request) {
  const keys = (await caches.keys())
    .filter((key) => key.startsWith(CACHE_PREFIX) && key.endsWith("-assets") && key !== ASSETS)
    .reverse()
    .slice(0, 3);

  for (const key of keys) {
    const cached = await (await caches.open(key)).match(request);
    if (cached) return cached;
  }
  return undefined;
}

async function immutableAsset(request) {
  const cache = await caches.open(ASSETS);
  const cached = await cache.match(request);
  if (cached) return cached;

  const previous = await matchPreviousAsset(request);
  try {
    const response = await fetch(request);
    if (response && response.ok && response.type === "basic") {
      cache.put(request, response.clone()).catch(() => undefined);
      return response;
    }
    return previous || response;
  } catch {
    return previous || Response.error();
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(ASSETS);
  const current = await cache.match(request);
  const cached = current || await matchPreviousAsset(request);
  const network = fetch(request)
    .then((response) => {
      if (response && response.ok && response.type === "basic") {
        cache.put(request, response.clone()).catch(() => undefined);
      }
      return response;
    })
    .catch(() => undefined);
  return cached || (await network) || Response.error();
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirstNavigation(request));
    return;
  }

  if (/\.(?:js|css|woff2?)$/i.test(url.pathname)) {
    event.respondWith(immutableAsset(request));
    return;
  }

  if (/\.(?:png|svg|jpg|jpeg|webp|avif|ico|json|webmanifest)$/i.test(url.pathname)) {
    event.respondWith(staleWhileRevalidate(request));
  }
});
