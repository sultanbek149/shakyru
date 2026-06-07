"use client";

import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import type { Wish } from "@/lib/types";

const SAMPLE: Pick<Wish, "name" | "message">[] = [
  { name: "Қонақ", message: "Тойларыңыз құтты болсын! Бақытты ғұмыр тілейміз." },
];

export default function WishesWall({
  slug,
  preview = false,
}: {
  slug: string;
  preview?: boolean;
}) {
  const [wishes, setWishes] = useState<Pick<Wish, "name" | "message">[]>(
    preview ? SAMPLE : [],
  );
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (preview) return;
    fetch(`/api/invitations/${slug}/wishes`)
      .then((r) => (r.ok ? r.json() : []))
      .then((data: Wish[]) => setWishes(data))
      .catch(() => {});
  }, [slug, preview]);

  async function submit() {
    if (preview || !name.trim() || !message.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/invitations/${slug}/wishes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), message: message.trim() }),
      });
      if (res.ok) {
        const w = (await res.json()) as Wish;
        setWishes((prev) => [w, ...prev]);
        setName("");
        setMessage("");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-[var(--inv-accent)]/25 bg-[var(--inv-surface)] p-6">
      <h3 className="text-center font-display text-xl text-[var(--inv-text)]">
        Тілек қалдырыңыз
      </h3>

      <div className="mt-4 space-y-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Есіміңіз"
          className="w-full rounded-xl border border-[var(--inv-accent)]/30 bg-[var(--inv-bg)] px-4 py-2.5 text-[var(--inv-text)] placeholder:text-[var(--inv-muted)]/70 outline-none focus:border-[var(--inv-accent)]"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Жылы тілегіңізді жазыңыз…"
          rows={3}
          className="w-full resize-none rounded-xl border border-[var(--inv-accent)]/30 bg-[var(--inv-bg)] px-4 py-2.5 text-[var(--inv-text)] placeholder:text-[var(--inv-muted)]/70 outline-none focus:border-[var(--inv-accent)]"
        />
        <button
          onClick={submit}
          disabled={preview || loading || !name.trim() || !message.trim()}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--inv-accent)] px-6 py-2.5 font-semibold text-[var(--inv-bg)] transition-opacity disabled:opacity-40"
        >
          <Send size={16} /> {loading ? "Жіберілуде…" : "Тілек жіберу"}
        </button>
      </div>

      {wishes.length > 0 && (
        <div className="mt-6 space-y-3">
          {wishes.map((w, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[var(--inv-accent)]/15 bg-[var(--inv-bg)] p-4"
            >
              <p className="text-sm leading-relaxed text-[var(--inv-text)]">“{w.message}”</p>
              <p className="mt-2 text-xs font-semibold text-[var(--inv-accent)]">— {w.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
