import { characters } from "../data/characters";
import { locations } from "../data/locations";
import { quests } from "../data/quests";
import { equipment } from "../data/equipment";
import { consumables, questItems } from "../data/items";
import { enemies } from "../data/bestiary";
import { traits } from "../data/traits";
import { builds } from "../data/builds";
import { mechanics } from "../data/mechanics";
import { href, type SectionId } from "../lib/router";
import type { ReactNode } from "react";

interface WikiTarget {
  section: SectionId;
  id: string;
  label: string;
}

const targets = new Map<string, WikiTarget>();

function register(section: SectionId, id: string, label: string, aliases: Array<string | undefined>) {
  for (const alias of aliases) {
    const value = alias?.trim();
    if (!value || value.length < 3) continue;
    const key = value.toLocaleLowerCase("ru");
    if (!targets.has(key)) targets.set(key, { section, id, label });
  }
}

// Priority matters when two game entities share an alias.
for (const item of characters) register("characters", item.id, item.ru, [item.ru, item.name]);
for (const item of locations) register("locations", item.id, item.ru, [item.ru, item.name]);
for (const item of enemies) register("bestiary", item.id, item.ru, [item.ru, item.name]);
for (const item of traits) register("traits", item.id, item.ru, [item.ru, item.name]);
for (const item of equipment) register("equipment", item.id, item.ru, [item.ru, item.name]);
for (const item of consumables) register("items", item.id, item.ru, [item.ru, item.name]);
for (const item of questItems) register("items", item.id, item.ru, [item.ru, item.name]);
for (const item of quests) register("quests", item.id, item.title, [item.title, item.original]);
for (const item of builds) register("builds", item.id, item.ru, [item.ru, item.name]);
for (const item of mechanics) {
  const section: SectionId =
    item.id === "piercing" ? "piercing" :
    item.id === "body-modifications" ? "body-modifications" :
    "mechanics";
  register(section, item.id, item.title, [item.title]);
}

const aliases = [...targets.keys()].sort((a, b) => b.length - a.length);
function escapeRegex(value: string): string {
  return value.split("").map((character) =>
    "\\^$.*+?()[]{}|".includes(character) ? `\\${character}` : character,
  ).join("");
}
const escaped = aliases.map(escapeRegex);
const WIKI_PATTERN = new RegExp(
  `(^|[^A-Za-zА-Яа-яЁё0-9])(${escaped.join("|")})(?=$|[^A-Za-zА-Яа-яЁё0-9])`,
  "giu",
);

export function WikiText({ text }: { text: string }) {
  if (!text || aliases.length === 0) return text;

  WIKI_PATTERN.lastIndex = 0;
  const output: ReactNode[] = [];
  let cursor = 0;
  let index = 0;
  let match: RegExpExecArray | null;

  while ((match = WIKI_PATTERN.exec(text)) !== null) {
    const start = match.index;
    const boundary = match[1];
    const label = match[2];
    const target = targets.get(label.toLocaleLowerCase("ru"));
    if (!target) continue;

    if (start > cursor) output.push(text.slice(cursor, start));
    if (boundary) output.push(boundary);
    output.push(
      <a
        key={`${target.section}-${target.id}-${index++}`}
        href={href(target.section, target.id)}
        className="wiki-crosslink"
        title={`Открыть раздел «${target.label}»`}
      >
        {label}
      </a>,
    );
    cursor = WIKI_PATTERN.lastIndex;
  }

  if (cursor === 0) return text;
  if (cursor < text.length) output.push(text.slice(cursor));
  return <>{output}</>;
}
