import { ArrowRight, BookOpen, MapPin, Users } from "lucide-react";
import { counts, SITE } from "../lib/meta";
import { href } from "../lib/router";
import { SectionSubhead } from "../components/ui";
import { GameFigure } from "../components/GameFigure";

const mapPreview = `${import.meta.env.BASE_URL}map/world-1600.webp`;
const heroPortrait = `${import.meta.env.BASE_URL}images/lona-hero.webp`;

const stats = [
  { label: "квестов", value: counts.quests, to: href("quests") },
  { label: "локаций", value: counts.locations, to: href("locations") },
  { label: "предметов", value: counts.items, to: href("items") },
  { label: "единиц снаряжения", value: counts.equipment, to: href("equipment") },
  { label: "противников", value: counts.bestiary, to: href("bestiary") },
  { label: "достижений", value: counts.achievements, to: href("achievements") },
];

const route = [
  {
    number: "01",
    title: "Освоиться в Ноэре",
    description: "Закройте обучение, найдите еду и безопасное место для ночлега.",
    link: "Первые шаги",
    to: href("beginners"),
  },
  {
    number: "02",
    title: "Найти постоянный заработок",
    description: "Разберитесь с заказами, маршрутами и тем, где выгоднее собирать ресурсы.",
    link: "Квесты",
    to: href("quests"),
  },
  {
    number: "03",
    title: "Собрать отряд",
    description: "Изучите линии компаньонов: некоторые решения закрывают персонажей навсегда.",
    link: "Персонажи",
    to: href("characters"),
  },
  {
    number: "04",
    title: "Подготовиться к отплытию",
    description: "Проверьте деньги, снаряжение и условия нужной концовки.",
    link: "Механики",
    to: href("mechanics", "economy"),
  },
  {
    number: "05",
    title: "Выбрать финал",
    description: "Условия побега, альтернативные финалы и последствия решений.",
    link: "Концовки",
    to: href("endings"),
  },
];

const index = [
  {
    title: "Прохождение и задания",
    description: "Пошаговые маршруты, требования, награды и события, которые легко пропустить.",
    to: href("quests"),
  },
  {
    title: "Карта и локации",
    description: "Координаты острова, опасность регионов, точки интереса и торговцы.",
    to: href("map"),
  },
  {
    title: "Персонажи и отряд",
    description: "NPC, компаньоны, условия найма и важные сюжетные связи.",
    to: href("characters"),
  },
  {
    title: "Снаряжение и предметы",
    description: "Оружие, броня, расходники, материалы, цены и рецепты.",
    to: href("items"),
  },
  {
    title: "Билды и механики",
    description: "Развитие персонажа, черты, характеристики и системы выживания.",
    to: href("builds"),
  },
  {
    title: "Секреты и достижения",
    description: "Скрытые места, коллекции, условия достижений и концовки.",
    to: href("secrets"),
  },
];

export function Home() {
  return (
    <div className="home-page">
      <section className="home-intro home-hero">
        <img className="home-hero-art" src={heroPortrait} alt="" aria-hidden="true" loading="eager" decoding="async" />
        <div className="home-hero-copy min-w-0">
          <p className="home-kicker">LonaRPG / русский путеводитель</p>
          <h1 className="home-title">
            <span>Архив</span>
            <span>Ноэра</span>
          </h1>
          <p className="home-lede">
            Практический справочник по острову: как пройти задания, найти нужные места,
            подготовить отряд и не потерять важные сюжетные ветки.
          </p>
          <div className="home-actions">
            <a href={href("beginners")} className="home-action-primary">
              Начать с первых шагов <ArrowRight className="h-4 w-4" />
            </a>
            <a href={href("map")} className="home-action-secondary">
              <MapPin className="h-4 w-4" /> Открыть карту
            </a>
          </div>
          <div className="home-edition">
            <span>Версия {SITE.version}</span>
            <span>Последняя сверка: {SITE.devDate}</span>
            <span>Содержит материалы 18+</span>
          </div>
        </div>

        </div>
      </section>

      <nav className="home-stats" aria-label="Содержимое архива">
        {stats.map((stat) => (
          <a key={stat.label} href={stat.to} className="home-stat">
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </a>
        ))}
      </nav>
      <div className="home-map-feature">
        <a href={href("map")} className="home-map-link" aria-label="Открыть интерактивную карту острова Ноэр">
          <img src={mapPreview} alt="Карта острова Ноэр" loading="lazy" decoding="async" />
          <div className="home-map-caption">
            <span>Атлас острова Ноэр</span>
            <small>45 локаций · открыть карту ↗</small>
          </div>
        </a>
      </div>



      <section className="mt-8">
        <SectionSubhead title="Кадры из игры" aside="реальные сцены LonaRPG" className="mb-4" />
        <div className="game-gallery">
          <GameFigure
            src="https://img.itch.zone/aW1nLzc4ODkwMDYucG5n/original/OunRhV.png"
            alt="Экран основных характеристик Лоны с игровым портретом и параметрами персонажа"
            caption="Характеристики и состояние Лоны"
            sourceLabel="itch.io"
            sourceUrl="https://itch.io/t/1869182/how-to-cook-stuff"
          />
          <GameFigure
            src="https://img.itch.zone/aW1nLzIwMTgyNTMzLnBuZw%3D%3D/original/G7rwvO.png"
            alt="Зал гильдии, NPC и стойка регистратора с диалогом"
            caption="Зал гильдии и сдача заданий"
            sourceLabel="itch.io"
            sourceUrl="https://itch.io/t/4645977/saving-hostages-is-to-well-payed"
          />
          <GameFigure
            src="https://img.itch.zone/aW1nLzc4ODkxNjMucG5n/original/ATxg1c.png"
            alt="Сражение Лоны с противниками в подземелье"
            caption="Бой и интерфейс сражения"
            sourceLabel="itch.io"
            sourceUrl="https://itch.io/t/1869182/how-to-cook-stuff"
          />
          <GameFigure
            src="https://img.itch.zone/aW1nLzc4ODkxNjEucG5n/original/NnaX6H.png"
            alt="Окно торговли с оружием, расходниками и снаряжением"
            caption="Инвентарь, оружие и торговля"
            sourceLabel="itch.io"
            sourceUrl="https://itch.io/t/1869182/how-to-cook-stuff"
          />
        </div>
      </section>

      <div className="home-lower">
        <section>
          <SectionSubhead title="Маршрут по игре" aside="от старта до отплытия" className="mb-5" />
          <div className="home-route-list">
            {route.map((step) => (
              <a key={step.number} href={step.to} className="home-route-item">
                <span className="home-route-number">{step.number}</span>
                <span className="min-w-0">
                  <strong className="home-route-title">{step.title}</strong>
                  <span className="home-route-description block">{step.description}</span>
                </span>
                <span className="home-route-tag">{step.link} ↗</span>
              </a>
            ))}
          </div>
        </section>

        <aside>
          <div className="home-side-note">
            <h3>Выберите сложность заранее</h3>
            <p>
              Для первого прохождения разумнее начать с Hard. На Hell и Doom меняются правила
              выживания, а отдельные достижения требуют выбрать сложность с самого начала.
            </p>
          </div>
          <div className="home-side-note">
            <h3>Проверьте спутников</h3>
            <p>
              Линии Коко-ны, Раррана, Томми и Лизы влияют на доступные варианты финала.
              Не откладывайте их задания на момент перед отплытием.
            </p>
            <a href={href("characters")} className="home-action-secondary mt-2">
              <Users className="h-4 w-4" /> Список персонажей
            </a>
          </div>
          <div className="home-caution">
            <strong className="font-semibold text-[#e2b0a5]">Внимание:</strong> в игре есть взрослые
            темы, жестокость и спойлеры. Подробные сюжетные исходы в соответствующих разделах скрыты.
          </div>
        </aside>
      </div>

      <section className="home-index">
        <SectionSubhead title="Содержание архива" aside="выберите нужный раздел" className="mb-3" />
        <div className="home-index-grid">
          {index.map((item) => (
            <a key={item.title} href={item.to} className="home-index-link">
              <strong>{item.title}</strong>
              <span>{item.description}</span>
            </a>
          ))}
        </div>
      </section>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-4 text-sm text-muted">
        <span className="inline-flex items-center gap-2"><BookOpen className="h-4 w-4 text-ember" /> Основано на источниках сообщества и проверках в игре</span>
        <a href={href("sources")} className="inline-flex items-center gap-1 text-[#d3ad79] hover:text-parchment">
          Источники и оговорки <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
