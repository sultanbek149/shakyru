import type { Category, CategorySlug } from "./types";
import { u } from "./images";

export const categories: Category[] = [
  {
    slug: "uilenu",
    title: "Үйлену тойы",
    subtitle: "Жас жұбайлардың бақытты сәті",
    emoji: "💍",
    image: u("photo-1519225421980-715cb0215aed", 900),
    defaultTheme: "emerald",
  },
  {
    slug: "qyz-uzatu",
    title: "Қыз ұзату",
    subtitle: "Аяулы қызды ақ жолға шығару",
    emoji: "🌸",
    image: u("photo-1583939003579-730e3918a45a", 900),
    defaultTheme: "rose",
  },
  {
    slug: "sundet",
    title: "Сүндет той",
    subtitle: "Ұл балаға арналған қуанышты той",
    emoji: "⭐",
    image: u("photo-1530023367847-a683933f4172", 900),
    defaultTheme: "royal",
  },
  {
    slug: "tusaukeser",
    title: "Тұсаукесер",
    subtitle: "Сәбидің алғашқы қадамы",
    emoji: "👣",
    image: u("photo-1492725764893-90b379c2b6e7", 900),
    defaultTheme: "ivory",
  },
  {
    slug: "merey",
    title: "Мерейтой",
    subtitle: "Мерейлі жасты атап өту",
    emoji: "🎉",
    image: u("photo-1513151233558-d860c5398176", 900),
    defaultTheme: "night",
  },
  {
    slug: "besik",
    title: "Бесік той",
    subtitle: "Шаңырақтағы жаңа қуаныш",
    emoji: "🌙",
    image: u("photo-1519689680058-324335c77eba", 900),
    defaultTheme: "ivory",
  },
  {
    slug: "betashar",
    title: "Беташар",
    subtitle: "Келінді ел-жұртқа таныстыру",
    emoji: "🕊️",
    image: u("photo-1465495976277-4387d4b0b4c6", 900),
    defaultTheme: "rose",
  },
  {
    slug: "combo",
    title: "Қос той",
    subtitle: "Бірнеше тойды бір шақыруда",
    emoji: "✨",
    image: u("photo-1464366400600-7168b8af9bc3", 900),
    defaultTheme: "emerald",
  },
];

export const categoryBySlug = (slug: string): Category | undefined =>
  categories.find((c) => c.slug === slug);

export const categoryTitle = (slug: CategorySlug): string =>
  categoryBySlug(slug)?.title ?? "Той";
