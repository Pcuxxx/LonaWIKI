import { Component, lazy, Suspense, useEffect, useState, type ComponentType, type ErrorInfo, type LazyExoticComponent, type ReactNode } from "react";
import { Layout, SearchPalette } from "./components/Layout";
import { knownSections, parseLocation, useRoute, type SectionId } from "./lib/router";
import { usePageMeta } from "./lib/seo";
import { trackPage } from "./lib/analytics";
import { PAGE_BY_ID } from "./lib/pages";
import { clearChunkRecoveryAttempt } from "./lib/chunk-recovery";

const FOCUS_PREFIXES = [
  "eq-",
  "item-",
  "qi-",
  "char-",
  "enemy-",
  "trait-",
  "build-",
  "loc-",
  "ach-",
  "ending-",
  "secret-",
  "painting-",
  "egg-",
  "cut-",
  "mech-",
  "quest-detail",
];

type SectionComponent = LazyExoticComponent<ComponentType<{ focusId?: string }>>;

const PageDiscussion = lazy(() => import("./components/PageDiscussion").then((m) => ({ default: m.PageDiscussion })));

const VIEWS: Record<SectionId, SectionComponent> = {
  home: lazy(() => import("./sections/Home").then((m) => ({ default: m.Home }))),
  beginners: lazy(() => import("./sections/Beginners").then((m) => ({ default: m.Beginners }))),
  quests: lazy(() => import("./sections/Quests").then((m) => ({ default: m.Quests }))),
  mechanics: lazy(() => import("./sections/Mechanics").then((m) => ({ default: m.Mechanics }))),
  piercing: lazy(() => import("./sections/Piercing").then((m) => ({ default: m.PiercingView }))),
  "body-modifications": lazy(() => import("./sections/BodyModifications").then((m) => ({ default: m.BodyModificationsView }))),
  equipment: lazy(() => import("./sections/Equipment").then((m) => ({ default: m.EquipmentView }))),
  items: lazy(() => import("./sections/Items").then((m) => ({ default: m.ItemsView }))),
  characters: lazy(() => import("./sections/Characters").then((m) => ({ default: m.CharactersView }))),
  bestiary: lazy(() => import("./sections/Bestiary").then((m) => ({ default: m.BestiaryView }))),
  traits: lazy(() => import("./sections/Traits").then((m) => ({ default: m.TraitsView }))),
  builds: lazy(() => import("./sections/Builds").then((m) => ({ default: m.BuildsView }))),
  locations: lazy(() => import("./sections/Locations").then((m) => ({ default: m.LocationsView }))),
  achievements: lazy(() => import("./sections/Achievements").then((m) => ({ default: m.AchievementsView }))),
  endings: lazy(() => import("./sections/Endings").then((m) => ({ default: m.EndingsView }))),
  secrets: lazy(() => import("./sections/Secrets").then((m) => ({ default: m.SecretsView }))),
  sources: lazy(() => import("./sections/Sources").then((m) => ({ default: m.SourcesView }))),
  map: lazy(() => import("./sections/Map").then((m) => ({ default: m.MapView }))),
  tracker: lazy(() => import("./sections/Tracker").then((m) => ({ default: m.TrackerView }))),
  tools: lazy(() => import("./sections/Tools").then((m) => ({ default: m.ToolsView }))),
  mods: lazy(() => import("./sections/Mods").then((m) => ({ default: m.ModsView }))),
  community: lazy(() => import("./sections/Community").then((m) => ({ default: m.CommunityView }))),
  stats: lazy(() => import("./sections/Stats").then((m) => ({ default: m.StatsView }))),
};

function scrollToFocus(id?: string) {
  if (!id) return () => {};
  let cancelled = false;
  let timer = 0;
  let attempts = 0;
  const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

  const tryScroll = () => {
    if (cancelled) return;
    for (const prefix of FOCUS_PREFIXES) {
      const el = document.getElementById(`${prefix}${id}`);
      if (el) {
        el.scrollIntoView({ behavior, block: "start" });
        return;
      }
    }
    // Ленивый раздел монтируется после первого кадра, а данные карты —
    // после подгрузки; поэтому пробуем несколько раз, пока не найдём якорь.
    if (++attempts < 20) timer = window.setTimeout(tryScroll, 100);
  };

  timer = window.setTimeout(tryScroll, 80);
  return () => {
    cancelled = true;
    window.clearTimeout(timer);
  };
}

function SectionFallback() {
  return (
    <div className="animate-pulse space-y-4 py-10" aria-label="Загрузка раздела">
      <div className="h-3 w-24 bg-line/70" />
      <div className="h-10 w-2/3 bg-line/50" />
      <div className="h-3 w-full max-w-xl bg-line/40" />
      <div className="mt-8 grid gap-3 md:grid-cols-2">
        <div className="h-28 border border-line/60 bg-white/[0.015]" />
        <div className="h-28 border border-line/60 bg-white/[0.015]" />
      </div>
    </div>
  );
}

type SectionErrorBoundaryProps = {
  children: ReactNode;
  resetKey: string;
};

type SectionErrorBoundaryState = {
  hasError: boolean;
};

class SectionErrorBoundary extends Component<SectionErrorBoundaryProps, SectionErrorBoundaryState> {
  state: SectionErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): SectionErrorBoundaryState {
    return { hasError: true };
  }

  componentDidUpdate(previousProps: SectionErrorBoundaryProps) {
    if (previousProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("LonaWIKI: failed to render a section", error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <section
        className="my-8 border border-[#bd6c54] bg-[#f7efe3] p-6 text-[#292c25]"
        role="alert"
        aria-live="polite"
      >
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#945637]">
          Не удалось открыть раздел
        </p>
        <h2 className="mb-2 font-serif text-2xl">Страница загрузилась не полностью</h2>
        <p className="mb-5 max-w-2xl text-sm leading-6">
          Возможно, браузер получил неполный файл во время обновления сайта или соединение прервалось.
          Остальная навигация продолжает работать. Перезагрузите страницу, чтобы повторить загрузку раздела.
        </p>
        <button
          type="button"
          className="border border-[#292c25] bg-[#292c25] px-4 py-2 text-sm font-medium text-[#f3eddf] transition hover:bg-[#414438]"
          onClick={() => window.location.reload()}
        >
          Перезагрузить страницу
        </button>
      </section>
    );
  }
}

function SectionReady({ routeKey, children }: { routeKey: string; children: ReactNode }) {
  useEffect(() => {
    clearChunkRecoveryAttempt();
  }, [routeKey]);

  return <>{children}</>;
}

export default function App() {
  const route = useRoute();
  const [searchOpen, setSearchOpen] = useState(false);
  usePageMeta(route);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const cancel = scrollToFocus(route.id);
    if (!route.id) window.scrollTo({ top: 0, behavior: "auto" });
    trackPage(`${window.location.pathname}${window.location.hash}`, document.title);
    return cancel;
  }, [route.section, route.id]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a");
      if (!anchor) return;
      const raw = anchor.getAttribute("href");
      if (!raw || raw.startsWith("#") || anchor.hasAttribute("download")) return;
      if (anchor.target && anchor.target !== "_self") return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;

      const base = import.meta.env.BASE_URL || "/";
      let path = url.pathname;
      if (base !== "/" && path.startsWith(base)) path = path.slice(base.length - 1);
      const segment = path.replace(/^\/+/, "").replace(/\/+$/, "").split("/")[0];
      if (segment && !knownSections.includes(segment as SectionId)) return;

      const next = parseLocation(url.pathname, url.hash);
      event.preventDefault();
      window.history.pushState({ section: next.section, id: next.id }, "", url.href);
      window.dispatchEvent(new Event("routechange"));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const View = VIEWS[route.section] ?? VIEWS.home;
  const pageMeta = PAGE_BY_ID[route.section] ?? PAGE_BY_ID.home;
  // На «Сообществе» comments уже развёрнуты, «Статистика» — служебная страница.
  const showDiscussion = route.section !== "community" && route.section !== "stats";

  return (
    <Layout route={route} onSearch={() => setSearchOpen(true)}>
      <SectionErrorBoundary resetKey={`${route.section}:${route.id ?? ""}`}>
        <Suspense fallback={<SectionFallback />}>
          <SectionReady routeKey={route.section}>
            <View focusId={route.id} />
          </SectionReady>
        </Suspense>
      </SectionErrorBoundary>
      {showDiscussion && (
        <SectionErrorBoundary resetKey={`${route.section}:discussion`}>
          <Suspense fallback={null}>
            <PageDiscussion pageId={route.section} pageTitle={pageMeta.label} />
          </Suspense>
        </SectionErrorBoundary>
      )}
      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </Layout>
  );
}
