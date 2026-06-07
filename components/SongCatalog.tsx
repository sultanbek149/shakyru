"use client";

import { useState } from "react";
import { Music2, Play } from "lucide-react";
import { songs, moodLabel } from "@/lib/songs";
import type { Song } from "@/lib/types";

type Filter = "all" | Song["mood"];
const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "Барлығы" },
  { key: "lyric", label: "Лирика" },
  { key: "salt", label: "Салт-дәстүр" },
  { key: "kuй", label: "Күй" },
  { key: "modern", label: "Заманауи" },
];

export default function SongCatalog() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? songs : songs.filter((s) => s.mood === filter);

  return (
    <div className="mx-auto max-w-3xl px-5 pb-20">
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              filter === f.key
                ? "bg-emerald text-cream shadow-soft"
                : "border border-gold/25 bg-white text-ink/70 hover:text-emerald"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {shown.map((s, i) => (
          <div
            key={s.id}
            className="flex items-center gap-4 rounded-2xl border border-gold/15 bg-white p-4 shadow-soft"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald/10 font-display text-sm font-bold text-emerald">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
              <Music2 size={18} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-ink">{s.title}</p>
              <p className="truncate text-xs text-muted">{s.artist}</p>
            </div>
            <span className="hidden rounded-full bg-sand px-3 py-1 text-xs text-muted sm:inline">
              {moodLabel[s.mood]}
            </span>
            <span className="text-xs text-muted">{s.duration}</span>
            <button
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald text-cream"
              aria-label="Тыңдау"
            >
              <Play size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
