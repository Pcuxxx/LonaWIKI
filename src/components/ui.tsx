import type { ReactNode } from "react";
import { useState } from "react";
import {
  AlertTriangle,
  ChevronDown,
  Eye,
  EyeOff,
  Info,
  Search,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";

export function SigilWatermark() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
      <path d="M60 6 114 60 60 114 6 60Z" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M60 22 98 60 60 98 22 60Z" fill="none" stroke="currentColor" strokeWidth="0.6" />
      <path d="M60 38v44M46 53l14-15 14 15" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="60" cy="85" r="2.4" fill="currentColor" />
    </svg>
  );
}

export function Sigil({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 2 37 20 20 38 3 20Z" fill="none" stroke="currentColor" strokeWidth="1" opacity=".55" />
      <path d="M20 8 31 20 20 32 9 20Z" fill="none" stroke="currentColor" strokeWidth=".75" opacity=".35" />
      <path d="M20 12v13M15 17l5-5 5 5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="20" cy="27" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  meta,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  meta?: ReactNode;
}) {
  return (
    <header className="section-heading">
      <p className="section-heading-kicker">{eyebrow}</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-5">
        <div className="min-w-0 flex-1">
          <h1 className="section-heading-title">{title}</h1>
          {description && <p className="section-heading-description mt-3">{description}</p>}
        </div>
        {meta && <div className="flex flex-wrap items-center gap-2 pb-1">{meta}</div>}
      </div>
    </header>
  );
}

export function SectionSubhead({
  title,
  aside,
  className = "mb-4",
}: {
  title: string;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h2 className="section-subhead-title">{title}</h2>
        {aside && <span className="text-sm text-muted">{aside}</span>}
      </div>
      <div className="section-subhead-rule mt-3" />
    </div>
  );
}

const badgeTones = {
  ember: "border-[#bc754e]/35 text-[#d9a27c]",
  blood: "border-[#a85b52]/40 text-[#d48e84]",
  gold: "border-[#c9a66f]/38 text-[#dbc08f]",
  frost: "border-[#91a9a7]/35 text-[#a9c1bd]",
  moss: "border-[#929b78]/35 text-[#b3bd96]",
  neutral: "border-[#b7ab96]/25 text-[#c8bda9]",
  violet: "border-[#9a87b7]/35 text-[#c1b2dc]",
} as const;

export function Badge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: ReactNode;
  tone?: keyof typeof badgeTones;
  className?: string;
}) {
  return (
    <span
      className={`badge ${badgeTones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

const calloutTones = {
  info: {
    box: "border-frost/25 bg-frost/[0.06]",
    icon: "text-frost",
    Icon: Info,
  },
  warn: {
    box: "border-gold/25 bg-gold/[0.06]",
    icon: "text-gold",
    Icon: AlertTriangle,
  },
  danger: {
    box: "border-blood/35 bg-blood/[0.08]",
    icon: "text-[#d98a8a]",
    Icon: ShieldAlert,
  },
  success: {
    box: "border-moss/30 bg-moss/[0.06]",
    icon: "text-moss",
    Icon: Sparkles,
  },
  adult: {
    box: "border-[#7f6aa8]/35 bg-[#7f6aa8]/[0.08]",
    icon: "text-[#b7a6d8]",
    Icon: Eye,
  },
} as const;

export function Callout({
  tone = "info",
  title,
  children,
}: {
  tone?: keyof typeof calloutTones;
  title?: string;
  children: ReactNode;
}) {
  const c = calloutTones[tone];
  const Icon = c.Icon;
  return (
    <div className={`wiki-callout my-5 border-l-2 border-y border-r ${c.box} px-4 py-3`}>
      <div className="flex gap-3">
        <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${c.icon}`} />
        <div className="min-w-0 text-sm leading-relaxed text-parchment/85">
          {title && (
            <div className="mb-1 text-sm font-semibold text-parchment">
              {title}
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}

export function Spoiler({
  children,
  label = "Показать спойлер",
  className = "",
}: {
  children: ReactNode;
  label?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={className}>
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="wiki-spoiler-trigger group flex w-full items-center gap-2.5 border border-line/80 px-3.5 py-2.5 text-left text-sm text-muted transition hover:text-parchment"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center text-ember">
            <Eye className="h-3.5 w-3.5" />
          </span>
          {label}
        </button>
      ) : (
        <div className="wiki-spoiler-content relative border border-line/70 p-3.5">
          <button
            onClick={() => setOpen(false)}
            className="absolute right-2 top-2 z-10 inline-flex items-center gap-1 border border-line px-2 py-1 text-xs text-muted transition hover:text-parchment"
          >
            <EyeOff className="h-3 w-3" /> скрыть
          </button>
          <div className="pt-7">{children}</div>
        </div>
      )}
    </div>
  );
}

export function Chips<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { id: T; label: string; count?: number }[];
  value: T;
  onChange: (v: T) => void;
  label?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onChange(o.id)}
          data-selected={value === o.id ? "true" : "false"}
          className="wiki-chip border px-3 py-1.5 text-sm transition"
        >
          {o.label}
          {typeof o.count === "number" && (
            <span className="ml-1.5 text-xs tabular-nums opacity-70">{o.count}</span>
          )}
        </button>
      ))}
    </div>
  );
}

export function SearchField({
  value,
  onChange,
  placeholder = "Поиск…",
  className = "",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted/60" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="wiki-search-input w-full border border-line/90 bg-void/55 py-2.5 pl-10 pr-9 text-sm text-parchment placeholder:text-muted/65 transition focus:border-ember/65 focus:bg-void/80 focus:outline-none focus:ring-1 focus:ring-ember/20"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-parchment"
          aria-label="Очистить"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export function DangerDots({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" title={`Опасность ${value} из 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 rounded-full ${
            i <= value
              ? value >= 4
                ? "bg-blood"
                : value >= 3
                  ? "bg-ember"
                  : "bg-moss"
              : "bg-line"
          }`}
        />
      ))}
    </span>
  );
}

export function EmptyState({ text }: { text: string }) {
  return (
    <div className="wiki-empty-state border-y border-line/70 px-6 py-12 text-center text-sm text-muted">
      {text}
    </div>
  );
}

export function BulletList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-parchment/85">
          <span className="mt-[9px] h-1 w-1 shrink-0 bg-ember/70" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Disclosure({
  title,
  children,
  hint,
  defaultOpen = false,
}: {
  title: ReactNode;
  children: ReactNode;
  hint?: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details open={defaultOpen} className="wiki-disclosure group border-y border-line/70">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3.5 text-sm text-parchment transition hover:text-gold">
        <span className="min-w-0">{title}</span>
        <span className="flex shrink-0 items-center gap-2 text-muted">
          {hint}
          <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
        </span>
      </summary>
      <div className="border-t border-line/70 py-4">{children}</div>
    </details>
  );
}

export function StatPill({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="wiki-stat-pill border-b border-line/70 py-2">
      <div className="text-xs text-muted">{label}</div>
      <div className="mt-0.5 font-display text-2xl leading-tight text-parchment">{value}</div>
    </div>
  );
}
