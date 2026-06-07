"use client";

import { useState } from "react";
import { Check, Heart, UserPlus, X } from "lucide-react";
import type { RsvpStatus } from "@/lib/types";

const OPTIONS: { value: RsvpStatus; label: string; icon: typeof Check }[] = [
  { value: "coming", label: "Келемін", icon: Check },
  { value: "with_partner", label: "Жұбайыммен келемін", icon: UserPlus },
  { value: "declined", label: "Келе алмаймын", icon: X },
];

export default function RsvpForm({
  slug,
  preview = false,
}: {
  slug: string;
  preview?: boolean;
}) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState<RsvpStatus | null>(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit() {
    if (preview || !name.trim() || !status) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/invitations/${slug}/rsvp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), status }),
      });
      if (res.ok) setDone(true);
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-3xl border border-[var(--inv-accent)]/30 bg-[var(--inv-surface)] p-8 text-center">
        <Heart className="mx-auto text-[var(--inv-accent)]" size={32} />
        <p className="mt-3 font-display text-xl text-[var(--inv-text)]">Рахмет!</p>
        <p className="mt-1 text-sm text-[var(--inv-muted)]">
          Жауабыңыз қабылданды. Тойда көріскенше!
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[var(--inv-accent)]/25 bg-[var(--inv-surface)] p-6">
      <h3 className="text-center font-display text-xl text-[var(--inv-text)]">
        Қатысуыңызды растаңыз
      </h3>
      <p className="mt-1 text-center text-sm text-[var(--inv-muted)]">
        Тойға келе аласыз ба?
      </p>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Есіміңіз"
        className="mt-5 w-full rounded-xl border border-[var(--inv-accent)]/30 bg-[var(--inv-bg)] px-4 py-3 text-[var(--inv-text)] placeholder:text-[var(--inv-muted)]/70 outline-none focus:border-[var(--inv-accent)]"
      />

      <div className="mt-3 grid gap-2">
        {OPTIONS.map((o) => (
          <button
            key={o.value}
            onClick={() => setStatus(o.value)}
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
              status === o.value
                ? "border-[var(--inv-accent)] bg-[var(--inv-accent)]/15 text-[var(--inv-text)]"
                : "border-[var(--inv-accent)]/20 text-[var(--inv-muted)] hover:border-[var(--inv-accent)]/50"
            }`}
          >
            <o.icon size={18} className="text-[var(--inv-accent)]" />
            {o.label}
          </button>
        ))}
      </div>

      <button
        onClick={submit}
        disabled={preview || loading || !name.trim() || !status}
        className="mt-4 w-full rounded-full bg-[var(--inv-accent)] px-6 py-3 font-semibold text-[var(--inv-bg)] transition-opacity disabled:opacity-40"
      >
        {preview ? "Алдын ала қарау" : loading ? "Жіберілуде…" : "Жауап беру"}
      </button>
    </div>
  );
}
