import { ArrowLeft, ArrowRight, BookOpen, FlaskConical, Gem, ShieldAlert } from "lucide-react";
import { mechanics } from "../data/mechanics";
import { href } from "../lib/router";
import { Badge, SectionHeader } from "../components/ui";
import { WikiText } from "../components/WikiText";

type AdultMechanicId = "piercing" | "body-modifications";

const tabs: Array<{ id: AdultMechanicId; label: string; icon: typeof Gem }> = [
  { id: "piercing", label: "Пирсинг", icon: Gem },
  { id: "body-modifications", label: "Модификации тела", icon: FlaskConical },
];

const sourceLinks = [
  {
    label: "Патчноуты LonaRPG RUS",
    note: "Названия PiercingEar, PiercingNose и PiercingNoseB; переименование старого состояния и уровни носового пирсинга.",
    url: "https://t.me/s/lonarpg/806",
  },
  {
    label: "Старый реестр state ID",
    note: "Вторичный список внутренних идентификаторов. Подтверждает наличие флагов в старых данных, но не список доступных процедур.",
    url: "https://es.scribd.com/document/975727211/Trucos-Lonarpg",
  },
  {
    label: "Руководство по клинике Элис",
    note: "Описывает Sterile и Gland removal, но автор указывает, что не обновлял игру после B.0.10.4.1.",
    url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3647346470",
  },
  {
    label: "LonaRPG Booba Mod",
    note: "Сторонний мод с генетической модификацией груди; требования относятся к старым версиям игры.",
    url: "https://github.com/Sawapine/LonaRPG_Booba",
  },
];

export function AdultMechanicPage({ mechanicId }: { mechanicId: AdultMechanicId }) {
  const section = mechanics.find((item) => item.id === mechanicId);
  if (!section) return null;

  const otherTab: AdultMechanicId = mechanicId === "piercing" ? "body-modifications" : "piercing";

  return (
    <div className="adult-mechanic-page">
      <SectionHeader
        eyebrow="Системы персонажа · 18+"
        title={section.title}
        description={section.lead}
        meta={
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="blood">18+</Badge>
            <span className="text-[10px] uppercase tracking-[0.16em] text-muted/45">Игровая механика</span>
          </div>
        }
      />

      <nav className="adult-mechanic-tabs" aria-label="Взрослые механики персонажа">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = tab.id === mechanicId;
          return (
            <a
              key={tab.id}
              href={href(tab.id)}
              aria-current={active ? "page" : undefined}
              className={active ? "adult-mechanic-tab is-active" : "adult-mechanic-tab"}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
              {active && <span className="adult-mechanic-tab-state">Открыто</span>}
            </a>
          );
        })}
      </nav>

      <div className="adult-mechanic-warning">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Здесь описаны игровые состояния, услуги NPC и последствия для прохождения.
          Сцены взрослого содержания не пересказываются. Часть доступных опций зависит от версии игры.
        </p>
      </div>

      <article className="adult-mechanic-article">
        {section.blocks.map((block, index) => (
          <section key={block.title} className="adult-mechanic-block">
            <div className="adult-mechanic-block-index">{String(index + 1).padStart(2, "0")}</div>
            <div className="min-w-0">
              <h2>{block.title}</h2>
              <div className="prose-wiki">
                {block.body.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}><WikiText text={paragraph} /></p>
                ))}
              </div>
              {block.table && (
                <div className="mt-4 overflow-x-auto border border-line">
                  <table className="wiki-table">
                    <thead>
                      <tr>{block.table.head.map((cell) => <th key={cell}>{cell}</th>)}</tr>
                    </thead>
                    <tbody>
                      {block.table.rows.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                          {row.map((cell, cellIndex) => (
                            <td key={cellIndex} className={cellIndex === 0 ? "font-medium text-parchment" : ""}>
                              <WikiText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        ))}
      </article>

      <section className="adult-mechanic-sources">
        <div className="adult-mechanic-sources-heading">
          <BookOpen className="h-4 w-4" />
          <h2>Источники и оговорки</h2>
        </div>
        <p>
          Для части сведений использованы материалы более ранних версий. Они подтверждают наличие механик,
          но не гарантируют, что цены, перечень услуг и условия полностью совпадают с B.0.10.8.31.
          Перед процедурой проверяй описание непосредственно в игре.
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <div className="adult-mechanic-source-list">
            {sourceLinks.map((source) => (
              <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="adult-mechanic-source-link">
                <span className="wiki-crosslink">{source.label} ↗</span>
                <span>{source.note}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="adult-mechanic-footer">
        <a href={href("mechanics")} className="adult-mechanic-back">
          <ArrowLeft className="h-3.5 w-3.5" />
          Все механики
        </a>
        <a href={href(otherTab)} className="adult-mechanic-next">
          {tabs.find((tab) => tab.id === otherTab)?.label}
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

