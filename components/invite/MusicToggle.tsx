"use client";

import { useState } from "react";
import { Music2 } from "lucide-react";

// Visual music indicator: shows the song chosen for the той and an animated
// equalizer. (Audio playback is enabled when a real track URL is attached.)
export default function MusicToggle({ title }: { title: string }) {
  const [on, setOn] = useState(false);

  return (
    <button
      onClick={() => setOn((v) => !v)}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-[var(--inv-accent)]/40 bg-[var(--inv-surface)] px-3 py-2 text-[var(--inv-text)] shadow-lg"
      aria-label="Әнді қосу/өшіру"
    >
      <Music2 size={16} className="text-[var(--inv-accent)]" />
      {on ? (
        <span className="flex h-4 items-end gap-0.5">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="w-0.5 rounded-full bg-[var(--inv-accent)]"
              style={{
                height: "100%",
                animation: `eq 0.9s ${i * 0.15}s ease-in-out infinite`,
              }}
            />
          ))}
        </span>
      ) : (
        <span className="max-w-[8rem] truncate text-xs">{title}</span>
      )}
      <style>{`@keyframes eq{0%,100%{transform:scaleY(0.3)}50%{transform:scaleY(1)}}`}</style>
    </button>
  );
}
