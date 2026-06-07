export type CategorySlug =
  | "uilenu"
  | "qyz-uzatu"
  | "sundet"
  | "tusaukeser"
  | "merey"
  | "besik"
  | "betashar"
  | "combo";

export interface Category {
  slug: CategorySlug;
  title: string;
  subtitle: string;
  emoji: string;
  image: string;
  defaultTheme: ThemeKey;
}

export type ThemeKey = "emerald" | "rose" | "royal" | "night" | "ivory";

export interface Template {
  id: string;
  code: string;
  title: string;
  category: CategorySlug;
  theme: ThemeKey;
  previewImg: string;
  price: number;
  popular?: boolean;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  mood: "lyric" | "salt" | "kuй" | "modern";
  duration: string;
}

export interface Invitation {
  id: string;
  slug: string;
  templateId: string;
  theme: ThemeKey;
  category: CategorySlug;
  eventTitle: string;
  hostNames: string;
  honoreeNames: string;
  greeting: string;
  date: string; // ISO: 2026-08-15
  time: string; // 18:00
  venueName: string;
  address: string;
  mapUrl: string;
  phones: string[];
  photos: string[];
  songId: string | null;
  addGuestNames: boolean;
  createdAt: string;
  status: "new" | "paid";
}

export interface Order extends Invitation {
  customerName: string;
  customerPhone: string;
  priceTotal: number;
}

export type RsvpStatus = "coming" | "with_partner" | "declined";

export interface Rsvp {
  id: string;
  slug: string;
  name: string;
  status: RsvpStatus;
  createdAt: string;
}

export interface Wish {
  id: string;
  slug: string;
  name: string;
  message: string;
  createdAt: string;
}
