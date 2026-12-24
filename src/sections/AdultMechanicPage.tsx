import { ArrowLeft, ArrowRight, BookOpen, FlaskConical, Gem, ShieldAlert } from "lucide-react";
import { mechanics } from "../data/mechanics";
import { href, type SectionId } from "../lib/router";
import { Badge, SectionHeader } from "../components/ui";
import { WikiText } from "../components/WikiText";

type AdultMechanicId = "piercing" | "body-modifications";

const tabs: Array<{ id: AdultMechanicId; label: string; icon: typeof Gem }> = [
  { id: "piercing", label: "Пирсинг", icon: Gem },
  { id: "body-modifications", label: "Модификации тела", icon: FlaskConical },
];

const sourceLinks = [
  {
    label: "Журнал обновлений LonaRPG RUS",
    url: "https://t.me/s/lonarpg/806",
  },
  {
    label: "Видео с расположением торговца",
    url: "https://www.youtube.com/watch?v=7QoJmACAGsQ",
  },
  {
    label: "Руководство сообщества Steam",
    url: "https://steamcommunity.com/sharedfiles/filedetails/?id=3647346470",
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
          {sourceLinks.map((source) => (
            <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="wiki-crosslink">
              {source.label} ↗
            </a>
          ))}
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

export function DedicatedMechanicLinkTarget(id: AdultMechanicId): SectionId {
  return id;
}
