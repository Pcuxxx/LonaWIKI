import { useMemo, useState } from "react";
import { ArrowRight, Check, Sparkles, Swords, X } from "lucide-react";
import { builds } from "../data/builds";
import { Badge, EmptyState, SectionHeader } from "../components/ui";
import { href } from "../lib/router";
import { WikiText } from "../components/WikiText";


const buildNotes: Record<string, { summary: string; plan: string[]; caution: string }> = {
  "hq-bruiser": { summary: "Физический фронтлайнер: двуручное оружие закрывает группы, высокий CON прощает ошибки, а ловушки помогают управлять узкими проходами.", plan: ["Начните с доступного копья или палицы и не покупайте HQ-оружие до открытия Weapons Expert.", "Поднимайте COM и CON как основные приоритеты, затем добавляйте SUR для ловушек и устойчивости.", "Переходите на Halberd или Shattered Katana, когда сможете оплатить не только оружие, но и запас зелий."], caution: "Не гонитесь за лучниками по открытому полю. Этот билд выигрывает в коридорах и на подготовленной позиции." },
  "sword-shield": { summary: "Самая простая физическая сборка: щит сглаживает ошибки, а одноручное оружие позволяет держать запасной инструмент в другой руке.", plan: ["Начните с Short Sword и доступного щита; не откладывайте покупку защиты ради урона.", "Поднимайте COM и CON, затем SUR и ловушки для сложных карт.", "Переход на Saber или Flail имеет смысл после Weapons Expert и накопления TP."], caution: "Блок не бесконечен: следите за STA и выходите из защиты до того, как персонаж потеряет возможность двигаться." },
  "shadow-assassin": { summary: "Стелс-сборка для одиночных целей и обхода столкновений. Сила не в обмене ударами, а в выборе момента и разделении группы.", plan: ["Откройте From the Shadows и Into the Darkness прежде, чем вкладываться в прямой урон.", "Используйте камни и кунай для отвлечения, а кинжал держите как основной инструмент завершения атаки.", "Поднимайте CON только настолько, чтобы пережить ошибку: в затяжном фронтальном бою билд проигрывает."], caution: "Плотная толпа и узкие коридоры ломают план. Не начинайте бой, пока не видите путь отхода." },
  sniper: { summary: "Дальний бой через Longbow и Snipe. Сборка особенно сильна, когда можно открыть бой из скрытности и не дать врагу сократить дистанцию.", plan: ["Сначала получите Longbow и Weapons Expert, затем отрабатывайте безопасную дистанцию.", "Сохраняйте запасной кинжал и ловушки для противников, которые всё же подошли.", "Распределяйте COM и SCU как главные приоритеты, но не превращайте персонажа в полностью хрупкую пушку."], caution: "Не стойте на линии атаки и не начинайте в тесной комнате: у снайпера мало времени на исправление ошибки." },
  "fire-mage": { summary: "Маг огня рассчитан на групповые столкновения: WIS усиливает магический урон, а огненные навыки помогают быстро зачистить скопление врагов.", plan: ["Откройте Mana Knowledge и проверьте требования к посоху и книге до покупки.", "Держите Blue Potion и свободный путь отступления: запас маны важнее лишнего предмета в сумке.", "Используйте AoE только когда компаньоны не попадают в область поражения."], caution: "Огонь опасен для компаньонов. На тесной карте не начинайте с массового заклинания." },
  "storm-mage": { summary: "Маг контроля, который использует связку воды и электричества. Важна не только характеристика WIS, но и сама карта боя.", plan: ["Соберите Water Staff и книгу электричества после Mana Knowledge.", "Сначала создавайте безопасное состояние для боя водой, затем используйте цепную молнию по подходящим целям.", "Оставляйте Blue Potion для длинных схваток, а не тратьте ману на каждую одиночную цель."], caution: "Электричество рядом с союзниками и на неподходящей поверхности может испортить бой. Проверяйте позицию." },
  succubus: { summary: "Нишевая взрослая сборка для дуэлей и социальных систем. Она не заменяет физический или магический билд против групп.", plan: ["Выберите её заранее: часть нужных черт и личности конфликтует с обычными боевыми путями.", "Следите за CON, STA, Arousal и зависимостями; не рассчитывайте только на один способ контроля.", "Подбирайте расходники под конкретную цель и держите вариант отхода."], caution: "На Hell/Doom риск окружения особенно высок. Эта сборка не является универсальной рекомендацией для первого прохождения." },
  trapper: { summary: "Контроль карты через подготовленные ловушки, приманки и безопасный отход. Хороша, когда игрок знает карту и может выбирать место боя.", plan: ["Откройте Hunter Training и Improved Traps до сложных маршрутов.", "Носите материалы и расходники для нескольких ловушек, но не перегружайте инвентарь.", "Поднимайте SUR и SCU; прямой COM нужен как запасной, а не основной инструмент."], caution: "Не начинайте бой, пока не готовы ловушки. Внезапное столкновение без свободной площади лишает сборку преимущества." },
  acolyte: { summary: "Поддержка и специализированный урон по нежити и аберрациям. Важны реликвии, вера и выживаемость отряда.", plan: ["Соберите обязательные черты Acolyte и Sacred Aegis до покупки божественного комплекта.", "Поддерживайте запас Holy Water и не тратьте ману на обычных противников без необходимости.", "Держитесь рядом с компаньонами: сборка ценнее как поддержка, чем как одиночный танк."], caution: "Не смешивайте её с Bloodlust и силовыми HQ-путями: часть сочетаний конфликтует." },
  merchant: { summary: "Экономическая сборка для маршрута к отплытию: обход боёв, выгодная торговля и точный контроль расходов.", plan: ["Сначала соберите базовые черты для социальных проверок и выживания.", "Продавайте ненужный лут, проверяйте курс обмена и не покупайте боевое снаряжение без причины.", "Сохраняйте резерв на билет, документы и обязательные квестовые расходы."], caution: "Персонаж хрупкий. Маршрут и запас еды важнее попыток победить каждого встречного." },
  "spear-kiter": { summary: "Копьё держит противника на двухклеточной дистанции. Это не танк: безопасность строится на отступлении и свободной линии движения.", plan: ["Начните с Wooden Spear, затем замените его на Metal Spear у кузнеца.", "Сначала улучшайте COM, затем SUR и CON для выживания и подготовки ловушек.", "Не занимайте вторую руку щитом: копьё двуручное, а главная защита — дистанция."], caution: "Если вас загнали в угол или окружили, длинное оружие перестаёт быть преимуществом." },
  duelist: { summary: "Пара Saber + Enhanced Dagger даёт разные варианты атаки без тяжёлого щита. Это активный ближний стиль, а не сборка для стояния на месте.", plan: ["Получите Weapons Expert до покупки пары HQ-оружия.", "Поднимайте COM и SCU, затем CON: быстрый урон бесполезен, если персонаж падает от первого размена.", "Держите Throwing Kunai как отдельный инструмент, не смешивайте его с основным запасом лечения."], caution: "Дорогая сборка с невысокой пассивной защитой. Не заходите в группу без плана разделения врагов." },
  musketeer: { summary: "Мушкетёр наказывает бронированные цели, но его темп зависит от безопасной перезарядки. Главная задача — не дать врагу прервать цикл.", plan: ["Получите Musket как награду за соответствующее задание; не покупайте комплект вокруг него вслепую.", "Прокачивайте COM и SCU, оставляя достаточно CON для переживания ошибки.", "Подготовьте дымовую бомбу и резервный кинжал на случай сближения."], caution: "Мушкет не подходит для тесных комнат и непрерывной стрельбы. После выстрела у вас должно быть место для перезарядки." },
  "field-scout": { summary: "Разведчик рассчитан на долгие вылазки: свет, еда, скрытность и информация о маршруте важнее максимального DPS.", plan: ["Сначала обеспечьте фонарь и устойчивый запас еды, затем собирайте Longbow и Weapons Expert.", "Повышайте SCU и SUR, не забывая CON: исследование заканчивается плохо, когда некому выдержать внезапный бой.", "Планируйте точки привала, безопасные выходы и места для пополнения запасов."], caution: "Не пытайтесь превращать этот билд в тяжёлого фронтовика. Его преимущество — выбрать, где и когда драться." }
};


const statLabels: Record<string, string> = {
  COM: "COM",
  CON: "CON",
  SUR: "SUR",
  SCU: "SCU",
  WIS: "WIS",
};

export function BuildsView({ focusId }: { focusId?: string }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(builds[0]?.id ?? "");

  const list = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("ru");
    if (!q) return builds;
    return builds.filter((b) =>
      [b.ru, b.name, b.role, b.difficulty, ...b.traits, ...b.gear, ...b.skills, ...b.pros, ...b.cons]
        .join(" ")
        .toLocaleLowerCase("ru")
        .includes(q),
    );
  }, [query]);

  const active = builds.find((b) => b.id === (focusId ?? selected)) ?? list[0] ?? builds[0];
  const notes = active ? buildNotes[active.id] : undefined;

  return (
    <div>
      <SectionHeader
        eyebrow="Персонаж"
        title="Билды"
        description="14 готовых сборок: распределение характеристик, черты, снаряжение и порядок боя. Цифры рассчитаны на 20–30 уровень, а не обязательны. У каждой сборки есть минусы."
        meta={
          <>
            <Badge tone="gold">{builds.length} сборок</Badge>
            <Badge tone="neutral">Hard → Doom</Badge>
            <Badge tone="violet">С порядком боя</Badge>
          </>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Оружие, роль, черта…"
          className="min-w-[220px] flex-1 border border-line bg-void/60 px-3 py-2 text-sm text-parchment placeholder:text-muted/40 focus:border-ember/50 focus:outline-none"
        />
        <span className="text-[10px] uppercase tracking-[0.16em] text-muted/45">
          {list.length} из {builds.length}
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
        <div className="max-h-[75vh] space-y-1 overflow-y-auto border border-line bg-void/30 p-1">
          {list.length === 0 ? (
            <EmptyState text="Сборки не найдены." />
          ) : (
            list.map((b) => (
              <button
                key={b.id}
                onClick={() => {
                  setSelected(b.id);
                  window.history.replaceState(null, "", href("builds", b.id));
                }}
                className={`w-full border-l-2 px-3 py-2.5 text-left transition ${
                  active?.id === b.id
                    ? "border-ember bg-ember/[0.08]"
                    : "border-transparent hover:bg-white/[0.025]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[13px] font-medium text-parchment">{b.ru}</span>
                  <ChevronMark />
                </div>
                <div className="truncate text-[10px] uppercase tracking-wider text-muted/50">
                  {b.name} · {b.difficulty}
                </div>
              </button>
            ))
          )}
        </div>

        {active && (
          <article id={`build-${active.id}`} className="card min-w-0 scroll-mt-24 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-1.5">
                  <Badge tone="gold">{active.difficulty}</Badge>
                  <Badge tone="neutral">Личность: {active.personality}</Badge>
                </div>
                <h2 className="font-display text-2xl leading-tight text-parchment">{active.ru}</h2>
                <p className="text-xs italic text-muted/50">{active.name}</p>
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted/45">Оценка</div>
                <div className="max-w-[180px] font-display text-sm text-gold/90">{active.rating}</div>
              </div>
            </div>

            <p className="mt-3 border-l-2 border-ember/30 pl-3 text-sm text-muted"><WikiText text={active.role} /></p>

            {notes && (
              <section className="build-notes mt-4">
                <div className="build-note">
                  <div className="build-note-label">Как работает</div>
                  <p><WikiText text={notes.summary} /></p>
                </div>
                <div className="build-note">
                  <div className="build-note-label">Порядок развития</div>
                  <ol>
                    {notes.plan.map((step, index) => (
                      <li key={index}><span>{index + 1}</span><WikiText text={step} /></li>
                    ))}
                  </ol>
                </div>
                <div className="build-note build-note-warning">
                  <div className="build-note-label">Где сборка уязвима</div>
                  <p><WikiText text={notes.caution} /></p>
                </div>
              </section>
            )}

            <div className="mt-5">
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted/55">
                  Очерёдность характеристик
                </h3>
                <span className="text-[9px] text-muted/35">внутренний вес, не очки статов</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                {Object.entries(active.stats).sort((a, b) => b[1] - a[1]).map(([key, value], index) => (
                  <div key={key} className="border border-line bg-white/[0.02] p-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] uppercase tracking-wider text-muted/45">{statLabels[key] ?? key}</span>
                      <span className="font-mono text-[8px] text-ember/65">0{index + 1}</span>
                    </div>
                    <div className="mt-1 font-display text-lg text-parchment">
                      {index === 0 ? "Главный" : index === 1 ? "Высокий" : index === 2 ? "Средний" : "Поддержка"}
                    </div>
                    <div className="mt-1 h-0.5 w-full bg-line">
                      <div className="h-0.5 bg-ember/70" style={{ width: String(Math.max(4, (value / Math.max(...Object.values(active.stats))) * 100)) + "%" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted/55">
                  <Sparkles className="h-3 w-3 text-gold/60" /> Черты
                </h3>
                <ul className="space-y-1">
                  {active.traits.map((t) => (
                    <li key={t} className="flex gap-2 text-[13px] text-parchment/85">
                      <span className="mt-[7px] h-1 w-1 shrink-0 bg-gold/70" /> <WikiText text={t} />
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted/55">
                  <Swords className="h-3 w-3 text-ember/60" /> Снаряжение
                </h3>
                <ul className="space-y-1">
                  {active.gear.map((g) => (
                    <li key={g} className="flex gap-2 text-[13px] text-parchment/85">
                      <span className="mt-[7px] h-1 w-1 shrink-0 bg-ember/70" /> <WikiText text={g} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted/55">
                Навыки
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {active.skills.map((s) => (
                  <span key={s} className="border border-line bg-white/[0.02] px-2 py-1 text-[11px] text-parchment/80">
                    <WikiText text={s} />
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted/55">
                Порядок боя и тактика
              </h3>
              <ol className="space-y-2">
                {active.rotation.map((r, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center border border-ember/20 bg-ember/[0.06] font-display text-[10px] text-ember">
                      {i + 1}
                    </span>
                    <span className="text-[13px] leading-relaxed text-parchment/85"><WikiText text={r} /></span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="border border-moss/20 bg-moss/[0.04] p-3">
                <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">
                  <Check className="h-3 w-3" /> Плюсы
                </div>
                <ul className="space-y-1">
                  {active.pros.map((p) => (
                    <li key={p} className="text-[12px] leading-relaxed text-parchment/80">
                      <WikiText text={p} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-blood/25 bg-blood/[0.05] p-3">
                <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d98a8a]">
                  <X className="h-3 w-3" /> Минусы
                </div>
                <ul className="space-y-1">
                  {active.cons.map((c) => (
                    <li key={c} className="text-[12px] leading-relaxed text-parchment/80">
                      <WikiText text={c} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-line/60 pt-3 text-[10px] text-muted/45">
              <span>Сборка: {active.name}</span>
              <a href={href("traits")} className="inline-flex items-center gap-1 text-ember/60 hover:text-ember">
                Все черты <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}

function ChevronMark() {
  return <ArrowRight className="h-3 w-3 shrink-0 text-muted/25" />;
}
