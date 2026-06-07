"use client";

import { useEffect, useState } from "react";

const UNITS = [
  { key: "days", label: "күн" },
  { key: "hours", label: "сағат" },
  { key: "minutes", label: "минут" },
  { key: "seconds", label: "секунд" },
] as const;

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function diff(target: number): Parts {
  const ms = Math.max(0, target - Date.now());
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms % 86_400_000) / 3_600_000),
    minutes: Math.floor((ms % 3_600_000) / 60_000),
    seconds: Math.floor((ms % 60_000) / 1000),
  };
}

export default function CountdownTimer({
  date,
  time,
}: {
  date: string;
  time: string;
}) {
  const target = new Date(`${date}T${time || "00:00"}:00`).getTime();
  // Start null so server & first client render match (avoids hydration mismatch);
  // the real countdown is computed only after mount.
  const [t, setT] = useState<Parts | null>(null);

  useEffect(() => {
    setT(diff(target));
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const v = t ?? { days: 0, hours: 0, minutes: 0, seconds: 0 };

  return (
    <div className="flex justify-center gap-2.5 sm:gap-4">
      {UNITS.map((u) => (
        <div
          key={u.key}
          className="flex w-16 flex-col items-center rounded-2xl border border-[var(--inv-accent)]/25 bg-[var(--inv-surface)] py-3 sm:w-20"
        >
          <span className="font-display text-2xl font-bold text-[var(--inv-accent)] sm:text-3xl tabular-nums">
            {String(v[u.key]).padStart(2, "0")}
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-wider text-[var(--inv-muted)]">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
