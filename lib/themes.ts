import type { CSSProperties } from "react";
import type { ThemeKey } from "./types";

export interface ThemeDef {
  key: ThemeKey;
  name: string; // Kazakh label
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  accentSoft: string;
  swatch: string; // for the picker chip (gradient)
}

export const themes: Record<ThemeKey, ThemeDef> = {
  emerald: {
    key: "emerald",
    name: "Зүмірет",
    bg: "#0c2c27",
    surface: "#103a33",
    text: "#f4ecd9",
    muted: "#b6c9c0",
    accent: "#d8b25e",
    accentSoft: "#e8d3a0",
    swatch: "linear-gradient(135deg,#0c2c27,#1c5347 55%,#d8b25e)",
  },
  rose: {
    key: "rose",
    name: "Раушан",
    bg: "#2a1620",
    surface: "#3a1f2c",
    text: "#f8ecef",
    muted: "#d8b9c2",
    accent: "#e6a8b4",
    accentSoft: "#f4d3da",
    swatch: "linear-gradient(135deg,#2a1620,#7a3a52 55%,#f0c2cc)",
  },
  royal: {
    key: "royal",
    name: "Көк патша",
    bg: "#0e1c34",
    surface: "#132545",
    text: "#eef2fb",
    muted: "#aebbd6",
    accent: "#d8b25e",
    accentSoft: "#ecd9a6",
    swatch: "linear-gradient(135deg,#0e1c34,#22417a 55%,#d8b25e)",
  },
  night: {
    key: "night",
    name: "Алтын түн",
    bg: "#161310",
    surface: "#221d18",
    text: "#f3ead7",
    muted: "#bdb09a",
    accent: "#e0bd6c",
    accentSoft: "#f0dcaa",
    swatch: "linear-gradient(135deg,#161310,#4a3c25 55%,#e0bd6c)",
  },
  ivory: {
    key: "ivory",
    name: "Меруерт",
    bg: "#f6efe2",
    surface: "#fffaf1",
    text: "#3a3024",
    muted: "#8a7d68",
    accent: "#bf9b49",
    accentSoft: "#e5d3a0",
    swatch: "linear-gradient(135deg,#f6efe2,#e3d2b0 55%,#bf9b49)",
  },
};

export const themeList = Object.values(themes);

// Returns CSS custom properties consumed by invitation components via
// `bg-[var(--inv-bg)]`, `text-[var(--inv-accent)]`, etc.
export function themeVars(key: ThemeKey): CSSProperties {
  const t = themes[key] ?? themes.emerald;
  return {
    ["--inv-bg" as string]: t.bg,
    ["--inv-surface" as string]: t.surface,
    ["--inv-text" as string]: t.text,
    ["--inv-muted" as string]: t.muted,
    ["--inv-accent" as string]: t.accent,
    ["--inv-accent-soft" as string]: t.accentSoft,
  };
}
