import { useEffect, useState } from "react";
import { BookOpen, ChevronRight, Compass } from "lucide-react";
import { mechanics } from "../data/mechanics";
import { href, navigate } from "../lib/router";
import { SectionHeader } from "../components/ui";
import { GameFigure } from "../components/GameFigure";
import { WikiText } from "../components/WikiText";

const visibleMechanics = mechanics.filter(
  (item) => item.id !== "piercing" && item.id !== "body-modifications",
);

export function Mechanics({ focusId }: { focusId?: string }) {
  const [active, setActive] = useState(focusId ?? visibleMechanics[0]?.id ?? "");

  useEffect(() => {
    const nodes = visibleMechanics
      .map((item) => document.getElementById(`mech-${item.id}`))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!("IntersectionObserver" in window) || nodes.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top - 104) - Math.abs(b.boundingClientRect.top - 104))[0];
        if (current) setActive(current.target.id.replace("mech-", ""));
      },
      { rootMargin: "-104px 0px -68% 0px", threshold: [0, 0.1, 0.4] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (focusId === "piercing" || focusId === "body-modifications") {
      navigate(focusId);
      return;
    }
    if (!focusId) return;
    setActive(focusId);
    const t = window.setTimeout(() => {
      document.getElementById(`mech-${focusId}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    return () => window.clearTimeout(t);
  }, [focusId]);

  const jump = (id: string) => {
    setActive(id);
    document.getElementById(`mech-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", href("mechanics", id));
  };

  return (
    <div>
      <SectionHeader
        eyebrow="Системы"
        title="Механики LonaRPG"
        description="Как устроены характеристики, бой, скрытность, выживание, взрослые системы и Rebirth. Только правила, числа и последствия."
        meta={
          <>
            <span className="text-[10px] uppercase tracking-[0.16em] text-muted/50">
              {visibleMechanics.length} разделов
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-blood/70">18+ в разделе «Секс»</span>
          </>
        }
      />
      <div className="mechanics-source-note flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] text-muted/40">
        <span>Источники и версия данных:</span>
        <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=3647346470" target="_blank" rel="noreferrer noopener" className="wiki-crosslink">Pimez · старые механики и тактика ↗</a>
        <a href="https://docs.google.com/spreadsheets/d/1QZY5F3jOEPXI_Wsaz3NfGvQXgpZS3MNWwupucf9K_WU/edit" target="_blank" rel="noreferrer noopener" className="wiki-crosslink">таблицы характеристик ↗</a>
        <a href="https://t.me/s/lonarpg" target="_blank" rel="noreferrer noopener" className="wiki-crosslink">сообщество LonaRPG RUS ↗</a>
        <span>У старого Steam-гайда предел актуальности примерно B.0.10.4.1; спорные цифры помечены.</span>
      </div>

      <div className="mechanics-layout grid min-w-0 items-start">
        <nav className="hidden lg:block">
          <div className="mechanics-index sticky top-20 p-3">
            <div className="mb-2 flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-muted/45">
              <Compass className="h-3.5 w-3.5 text-ember/60" /> Содержание
            </div>
            <div className="space-y-0.5">
              {visibleMechanics.map((m) => (
                <button
                  key={m.id}
                  onClick={() => jump(m.id)}
                  className={`flex w-full items-center justify-between gap-2 border-l-2 px-2 py-1.5 text-left text-[12px] leading-snug transition ${
                    active === m.id
                      ? "border-ember bg-ember/[0.07] text-parchment"
                      : "border-transparent text-muted hover:text-parchment"
                  }`}
                >
                  <span>{m.title}</span>
                  <ChevronRight className="h-3 w-3 shrink-0 opacity-30" />
                </button>
              ))}
            </div>
          </div>
        </nav>

        <div className="min-w-0 space-y-5">
          {visibleMechanics.map((section) => (
            <section
              key={section.id}
              id={`mech-${section.id}`}
              className="mechanics-article cv-section section-anchor scroll-mt-24"
            >
              <div className="mb-1 flex items-center gap-2 text-[9px] uppercase tracking-[0.24em] text-ember/60">
                <BookOpen className="h-3.5 w-3.5" /> Раздел
              </div>
              <h2 className="font-display text-2xl text-parchment">{section.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted"><WikiText text={section.lead} /></p>
              {section.id === "controls" && (
                <div className="mt-4 max-w-xl">
                  <GameFigure
                    src="https://cdn.ag.ru/media/screenshots/9f3/9f3b1ad2069cb8542caaec6c7c70a8a1.jpg"
                    alt="Игровое меню LonaRPG со списком навыков, назначенными кнопками и описанием установки ловушки"
                    caption="Экран навыков и назначение кнопок"
                    sourceLabel="AG.ru"
                    sourceUrl="https://ag.ru/games/lonarpg/screenshots"
                  />
                </div>
              )}

              {section.id === "combat" && (
                <div className="mt-4 max-w-xl">
                  <GameFigure
                    src="https://img.itch.zone/aW1nLzc4ODkxNjMucG5n/original/ATxg1c.png"
                    alt="Реальный боевой экран LonaRPG с врагами, индикаторами здоровья и панелью действий"
                    caption="Так выглядит бой в подземельях"
                    sourceLabel="itch.io"
                    sourceUrl="https://itch.io/t/1869182/how-to-cook-stuff"
                  />
                </div>
              )}
              <div className="mt-5 space-y-5">
                {section.blocks.map((block) => (
                  <div key={block.title}>
                    <h3 className="mb-2 border-l-2 border-ember/40 pl-2.5 font-display text-base text-parchment">
                      {block.title}
                    </h3>
                    <div className="prose-wiki">
                      {block.body.map((p, i) => (
                        <p key={i}><WikiText text={p} /></p>
                      ))}
                    </div>
                    {block.table && (
                      <div className="mt-3 overflow-x-auto border border-line">
                        <table className="wiki-table">
                          <thead>
                            <tr>
                              {block.table.head.map((h) => (
                                <th key={h}>{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {block.table.rows.map((row, ri) => (
                              <tr key={ri}>
                                {row.map((cell, ci) => (
                                  <td key={ci} className={ci === 0 ? "font-medium text-parchment" : ""}>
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
                ))}
              </div>
              {(section.id === "piercing" || section.id === "body-modifications") && (
                <p className="mt-4 border-l-2 border-gold/25 pl-3 text-[10px] leading-relaxed text-muted/45">
                  Сверка: <a className="wiki-crosslink" href="https://steamcommunity.com/sharedfiles/filedetails/?id=3647346470" target="_blank" rel="noopener noreferrer">руководство сообщества Steam</a> и журнал обновлений LonaRPG RUS. Формулировки без подтверждённых числовых значений намеренно оставлены качественными.
                </p>
              )}
              <div className="mt-5 flex justify-end border-t border-line/60 pt-3">
                <a
                  href={href("mechanics", section.id)}
                  className="text-[10px] uppercase tracking-[0.16em] text-muted/40 hover:text-ember"
                >
                  Ссылка на раздел
                </a>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
