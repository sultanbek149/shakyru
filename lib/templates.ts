import type { Template } from "./types";
import { u, photoPool } from "./images";

const BASE = 3900;
const LUX = 4900;

export const templates: Template[] = [
  // Үйлену тойы
  { id: "t-prestig23", code: "PRESTIG23", title: "Prestige", category: "uilenu", theme: "emerald", previewImg: u(photoPool.wedding[0], 800), price: BASE, popular: true },
  { id: "t-aurora07", code: "AURORA07", title: "Aurora", category: "uilenu", theme: "night", previewImg: u(photoPool.wedding[1], 800), price: BASE },
  { id: "t-royal31", code: "ROYAL31", title: "Royal", category: "uilenu", theme: "royal", previewImg: u(photoPool.wedding[3], 800), price: LUX, popular: true },
  { id: "t-blossom14", code: "BLOSSOM14", title: "Blossom", category: "uilenu", theme: "ivory", previewImg: u(photoPool.flowers[1], 800), price: BASE },

  // Қыз ұзату
  { id: "t-aru09", code: "ARU09", title: "Aru", category: "qyz-uzatu", theme: "rose", previewImg: u(photoPool.wedding[4], 800), price: BASE, popular: true },
  { id: "t-zhanar18", code: "ZHANAR18", title: "Zhanar", category: "qyz-uzatu", theme: "ivory", previewImg: u(photoPool.flowers[0], 800), price: BASE },
  { id: "t-gauhar25", code: "GAUHAR25", title: "Gauhar", category: "qyz-uzatu", theme: "rose", previewImg: u(photoPool.flowers[3], 800), price: BASE },

  // Сүндет той
  { id: "t-batyr05", code: "BATYR05", title: "Batyr", category: "sundet", theme: "royal", previewImg: u(photoPool.party[0], 800), price: BASE, popular: true },
  { id: "t-sultan12", code: "SULTAN12", title: "Sultan", category: "sundet", theme: "night", previewImg: u(photoPool.banquet[0], 800), price: BASE },

  // Тұсаукесер / Бесік той
  { id: "t-elegant12", code: "ELEGANT12", title: "Elegant", category: "besik", theme: "ivory", previewImg: u(photoPool.baby[0], 800), price: BASE, popular: true },
  { id: "t-nurbobek3", code: "NURBOBEK3", title: "Nur", category: "tusaukeser", theme: "ivory", previewImg: u(photoPool.baby[2], 800), price: BASE },

  // Мерейтой
  { id: "t-merey50", code: "MEREY50", title: "Merey", category: "merey", theme: "night", previewImg: u(photoPool.party[1], 800), price: BASE, popular: true },
  { id: "t-altyn60", code: "ALTYN60", title: "Altyn", category: "merey", theme: "emerald", previewImg: u(photoPool.banquet[1], 800), price: BASE },

  // Беташар
  { id: "t-betashar1", code: "KELIN21", title: "Kelin", category: "betashar", theme: "rose", previewImg: u(photoPool.wedding[2], 800), price: BASE },

  // Қос той
  { id: "t-duo01", code: "QOSTOI01", title: "Qos toi", category: "combo", theme: "emerald", previewImg: u(photoPool.banquet[2], 800), price: LUX },
  { id: "t-duo02", code: "QOSTOI02", title: "Qos toi Lux", category: "combo", theme: "royal", previewImg: u(photoPool.banquet[3], 800), price: LUX },
];

export const templateById = (id: string): Template | undefined =>
  templates.find((t) => t.id === id);

export const templatesByCategory = (slug: string): Template[] =>
  templates.filter((t) => t.category === slug);
