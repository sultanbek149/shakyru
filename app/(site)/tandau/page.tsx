import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import Reveal from "@/components/Reveal";
import OrnamentDivider from "@/components/OrnamentDivider";
import { categories } from "@/lib/categories";

export const metadata: Metadata = {
  title: "Шақыру түрін таңдаңыз",
  description: "Той түрін таңдап, әсем электронды шақыру жасаңыз.",
};

export default function TandauPage() {
  return (
    <div className="bg-cream">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-ornament opacity-50" />
        <div className="relative mx-auto max-w-3xl px-5 py-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Шақыру түрін таңдаңыз
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-ink sm:text-5xl">
            Қандай қуанышыңыз бар?
          </h1>
          <p className="mt-4 text-muted">
            Той түрін таңдаңыз — қалғанын біз 5 минутта дайындауға көмектесеміз.
          </p>
          <OrnamentDivider className="mt-6" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.05}>
              <Link
                href={`/builder?category=${c.slug}`}
                className="group block overflow-hidden rounded-3xl border border-gold/15 bg-white shadow-soft transition-transform hover:-translate-y-1.5"
              >
                <div className="relative h-48 overflow-hidden">
                  <SafeImage src={c.image} alt={c.title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" fallbackLabel={c.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/75 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 text-3xl">{c.emoji}</span>
                  <div className="absolute inset-x-4 bottom-4 text-cream">
                    <h2 className="font-display text-xl font-semibold">{c.title}</h2>
                  </div>
                </div>
                <div className="flex items-center justify-between p-5">
                  <p className="text-sm text-muted">{c.subtitle}</p>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald text-cream transition-transform group-hover:translate-x-0.5">
                    <ArrowRight size={16} />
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
