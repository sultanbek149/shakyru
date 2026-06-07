import type { Song } from "./types";

// Той кешіне жиі қойылатын әндер каталогы (демо мәліметтер).
export const songs: Song[] = [
  { id: "s1", title: "Қарақат көзді аруым", artist: "Қыдырәлі Болманов", mood: "lyric", duration: "3:42" },
  { id: "s2", title: "Той жыры", artist: "Роза Рымбаева", mood: "modern", duration: "4:05" },
  { id: "s3", title: "Жар-жар", artist: "Халық әні", mood: "salt", duration: "2:58" },
  { id: "s4", title: "Аяулым", artist: "Димаш Құдайберген", mood: "lyric", duration: "4:30" },
  { id: "s5", title: "Сүйген жарым", artist: "Қайрат Нұртас", mood: "modern", duration: "3:20" },
  { id: "s6", title: "Адай", artist: "Күй — Құрманғазы", mood: "kuй", duration: "2:10" },
  { id: "s7", title: "Беташар жыры", artist: "Халық дәстүрі", mood: "salt", duration: "5:12" },
  { id: "s8", title: "Анашым", artist: "Ескендір Хасанғалиев", mood: "lyric", duration: "4:18" },
  { id: "s9", title: "Той думан", artist: "Тойдухан", mood: "modern", duration: "3:55" },
  { id: "s10", title: "Сарыжайлау", artist: "Күй — Дәулеткерей", mood: "kuй", duration: "3:01" },
  { id: "s11", title: "Гүлдер-ай", artist: "Мақпал Жүнісова", mood: "lyric", duration: "3:48" },
  { id: "s12", title: "Қош келдіңіз", artist: "Той ансамблі", mood: "modern", duration: "3:12" },
];

export const songById = (id: string | null): Song | undefined =>
  id ? songs.find((s) => s.id === id) : undefined;

export const moodLabel: Record<Song["mood"], string> = {
  lyric: "Лирика",
  salt: "Салт-дәстүр",
  kuй: "Күй",
  modern: "Заманауи",
};
