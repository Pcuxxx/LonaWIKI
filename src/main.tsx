import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { href, parseHash } from "./lib/router";
import { initAnalytics } from "./lib/analytics";
import { registerServiceWorker } from "./lib/pwa";
import { chunkRecoveryKey } from "./lib/chunk-recovery";

// Старые ссылки #/items/id → /items#id. Делаем до рендера, чтобы не мигал hash-маршрут.
if (window.location.hash.startsWith("#/")) {
  const route = parseHash(window.location.hash);
  window.history.replaceState({ section: route.section, id: route.id }, "", href(route.section, route.id));
}

// A lazy chunk can briefly be missing while GitHub Pages/CDN is updating.
 // Retry once per route, then let the page-level error boundary show recovery UI.
window.addEventListener("vite:preloadError", (event: Event) => {
  let canRetry = false;
  try {
    const key = chunkRecoveryKey();
    if (window.sessionStorage.getItem(key) === "1") return;
    window.sessionStorage.setItem(key, "1");
    canRetry = true;
  } catch {
    // When storage is blocked, avoid an automatic reload loop.
  }
  if (!canRetry) return;
  event.preventDefault();
  window.location.reload();
}, { capture: true });

initAnalytics();
registerServiceWorker();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
