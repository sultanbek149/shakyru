import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import Reveal from "@/components/Reveal";
import OrnamentDivider from "@/components/OrnamentDivider";
import { posts } from "@/lib/posts";
import { formatDateKz } from "@/lib/format";

export const metadata: Metadata = {
  title: "Той жайлы",
  description: "Той ұйымдастыру туралы пайдалы кеңестер, дәстүрлер мен жаңалықтар.",
};

export default function ToiJailyPage() {
  return (
    <div className="bg-cream">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-ornament opacity-50" />
        <div className="relative mx-auto max-w-3xl px-5 py-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Той жайлы
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-ink sm:text-5xl">
            Пайдалы кеңестер мен дәстүрлер
          </h1>
          <p className="mt-4 text-muted">
            Тойды әсем әрі жайлы ұйымдастыруға арналған мақалалар.
          </p>
          <OrnamentDivider className="mt-6" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <Link
                href={`/toi-jaily/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gold/15 bg-white shadow-soft transition-transform hover:-translate-y-1.5"
              >
                <div className="relative h-48 overflow-hidden">
                  <SafeImage src={p.image} alt={p.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" fallbackLabel="Той жайлы" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs text-gold">{formatDateKz(p.date)}</span>
                  <h2 className="mt-2 font-display text-lg font-semibold text-ink">{p.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald">
                    Толық оқу <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
