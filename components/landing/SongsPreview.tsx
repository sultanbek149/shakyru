import Link from "next/link";
import { Music2, Play, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import OrnamentDivider from "@/components/OrnamentDivider";
import { songs, moodLabel } from "@/lib/songs";

export default function SongsPreview() {
  const preview = songs.slice(0, 6);
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <Reveal className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
          Той әндері
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
          Шақыруыңызға ән қосыңыз
        </h2>
        <OrnamentDivider className="mt-5" />
      </Reveal>

      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {preview.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.04}>
            <div className="flex items-center gap-3 rounded-2xl border border-gold/15 bg-white p-4 shadow-soft">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald/10 text-emerald">
                <Music2 size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-ink">{s.title}</p>
                <p className="truncate text-xs text-muted">
                  {s.artist} · {moodLabel[s.mood]}
                </p>
              </div>
              <span className="text-xs text-muted">{s.duration}</span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gold/15 text-gold">
                <Play size={16} />
              </span>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/ander"
          className="inline-flex items-center gap-2 rounded-full bg-emerald px-7 py-3.5 text-base font-semibold text-cream shadow-soft transition-transform hover:-translate-y-0.5"
        >
          Барлық әндер <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
