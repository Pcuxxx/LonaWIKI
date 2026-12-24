export type CharacterPortraitKind = "portrait" | "sprite" | "scene";

export type CharacterPortraitData = {
  src?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  kind: CharacterPortraitKind;
  caption: string;
  alt: string;
};

const merymePortrait: CharacterPortraitData = {
  src: "https://file.namu.moe/file/f6b645e265c9f72c003a0d471dd916bd9a2e5db65d0f62ebed4613e2dd71b347",
  sourceUrl: "https://www.namu.moe/w/LonaRPG/%EB%93%B1%EC%9E%A5%EC%9D%B8%EB%AC%BC",
  sourceLabel: "Namu Mirror",
  kind: "portrait",
  caption: "Портрет хозяйки «Горящего бочонка»",
  alt: "Мэрим, известная в Ноэре как Большая Мама",
};

export const characterPortraits: Record<string, CharacterPortraitData> = {
  lona: {
    src: "https://pbs.twimg.com/media/Ggez4i4W8AAWGPS.jpg",
    sourceUrl: "https://x.com/LonaRPG/with_replies",
    sourceLabel: "X · LonaRPG",
    kind: "portrait",
    caption: "Портрет главной героини",
    alt: "Лона Фаллдин в красном плаще",
  },
  cocona: {
    src: "https://pbs.twimg.com/media/Ggez9omXQAAz2YG.jpg",
    sourceUrl: "https://x.com/LonaRPG/with_replies",
    sourceLabel: "X · LonaRPG",
    kind: "portrait",
    caption: "Портрет Коко-ны",
    alt: "Коко-на, некромантка из катакомб",
  },
  meryme: merymePortrait,
  "big-mama": merymePortrait,
  elise: {
    src: "https://thb.tildacdn.com/tild3365-6561-4765-a361-346465323535/-/empty/Mteen_elise_normal.png",
    sourceUrl: "https://lonarpg.tilda.ws/guide/followers",
    sourceLabel: "Гайд сообщества",
    kind: "sprite",
    caption: "Игровой спрайт Элиса",
    alt: "Элис, юный врач Ноэра",
  },
  edward: {
    kind: "portrait",
    caption: "Отдельный публичный портрет не найден",
    alt: "Портрет капитана Эдварда пока недоступен",
  },
  lisa: {
    src: "https://i.ytimg.com/vi/L_QT1QrQF88/hqdefault.jpg",
    sourceUrl: "https://www.youtube.com/watch?v=L_QT1QrQF88",
    sourceLabel: "YouTube · поиск Лизы",
    kind: "scene",
    caption: "Кадр из задания по поиску Лизы",
    alt: "Игровая сцена из задания, посвящённого Лизе",
  },
  milo: {
    src: "https://img.itch.zone/aW1nLzEzOTg3NzYxLnBuZw%3D%3D/original/5m36J%2F.png",
    sourceUrl: "https://itch.io/t/3279031/romance-options",
    sourceLabel: "itch.io · сообщество",
    kind: "scene",
    caption: "Сцена диалога с Мило",
    alt: "Мило разговаривает с Лоной в зале",
  },
  cecily: {
    src: "https://thb.tildacdn.com/tild6336-3136-4561-a561-663831333762/-/empty/CecilyNormal.png",
    sourceUrl: "https://lonarpg.tilda.ws/guide/followers",
    sourceLabel: "Гайд сообщества",
    kind: "sprite",
    caption: "Игровой спрайт Сесилии",
    alt: "Сесилия Иглмор, дворянка и компаньон",
  },
  "gray-rat": {
    src: "https://thb.tildacdn.com/tild6236-3266-4361-a162-353964366533/-/empty/GrayRatNormal.png",
    sourceUrl: "https://lonarpg.tilda.ws/guide/followers",
    sourceLabel: "Гайд сообщества",
    kind: "sprite",
    caption: "Игровой спрайт Серого Крыса",
    alt: "Серый Крыс в тяжёлом снаряжении",
  },
  "david-born": {
    src: "https://thb.tildacdn.com/tild6336-6235-4834-b262-393834616530/-/empty/DavidBorn_normal.png",
    sourceUrl: "https://lonarpg.tilda.ws/guide/followers",
    sourceLabel: "Гайд сообщества",
    kind: "sprite",
    caption: "Игровой спрайт Дэвида Борна",
    alt: "Дэвид Борн, наёмник и убийца драконов",
  },
  bobo: {
    src: "https://thb.tildacdn.com/tild3163-3365-4838-b861-366135353664/-/empty/BoboNormal.png",
    sourceUrl: "https://lonarpg.tilda.ws/guide/followers",
    sourceLabel: "Гайд сообщества",
    kind: "sprite",
    caption: "Игровой спрайт Бобо",
    alt: "Бобо-производитель, кабан-компаньон",
  },
  tommy: {
    src: "https://i.ytimg.com/vi/7Eef_ywPcOE/hqdefault.jpg",
    sourceUrl: "https://www.youtube.com/watch?v=7Eef_ywPcOE",
    sourceLabel: "YouTube · квест Томми",
    kind: "scene",
    caption: "Кадр из задания «Спасти Томми»",
    alt: "Игровая сцена из задания по спасению Томми",
  },
  rarran: {
    src: "https://i.ytimg.com/vi/vySuIjZ1LkA/hqdefault.jpg",
    sourceUrl: "https://www.youtube.com/watch?v=vySuIjZ1LkA",
    sourceLabel: "YouTube · линия культа",
    kind: "scene",
    caption: "Кадр из линии Разносчика Лжи",
    alt: "Игровая сцена квестовой линии, в которой спасают Раррана",
  },
  "sea-witch": {
    src: "https://i.ytimg.com/vi/vdRVbOVowqg/hqdefault.jpg",
    sourceUrl: "https://www.youtube.com/watch?v=vdRVbOVowqg",
    sourceLabel: "YouTube · Фиштопия",
    kind: "scene",
    caption: "Кадр из квестовой линии Фиштопии",
    alt: "Игровая сцена из линии Фиштопии, связанной с Морской Ведьмой",
  },
  "fortune-teller": {
    kind: "portrait",
    caption: "Отдельный публичный портрет не найден",
    alt: "Портрет Эбони Ш-Уб пока недоступен",
  },
  justice: {
    src: "https://i.ytimg.com/vi/8UMjUQp9G3s/hqdefault.jpg",
    sourceUrl: "https://www.youtube.com/watch?v=8UMjUQp9G3s",
    sourceLabel: "YouTube · битва с Джастисом",
    kind: "scene",
    caption: "Сцена встречи с Джастисом",
    alt: "Игровая сцена битвы с Джастисом",
  },
  snowflake: {
    src: "https://i.ytimg.com/vi/UcmoUn3cvK0/hqdefault.jpg",
    sourceUrl: "https://www.youtube.com/watch?v=UcmoUn3cvK0",
    sourceLabel: "YouTube · Snowflake",
    kind: "scene",
    caption: "Кадр из знакомства со Снежинкой",
    alt: "Игровая сцена знакомства со Снежинкой",
  },
};
