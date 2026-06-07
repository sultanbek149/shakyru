import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import Reveal from "@/components/Reveal";
import OrnamentDivider from "@/components/OrnamentDivider";
import { categories } from "@/lib/categories";

export default function CategoryGrid() {
  return (
    <section id="categories" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
          Той түрлері
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
          Қай тойға шақыру керек?
        </h2>
        <OrnamentDivider className="mt-5" />
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {categories.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.05}>
            <Link
              href={`/builder?category=${c.slug}`}
              className="group block overflow-hidden rounded-2xl border border-gold/15 bg-white shadow-soft transition-transform hover:-translate-y-1"
            >
              <div className="relative h-36 overflow-hidden sm:h-44">
                <SafeImage
                  src={c.image}
                  alt={c.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  fallbackLabel={c.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/70 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 text-2xl">{c.emoji}</span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold text-ink">{c.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{c.subtitle}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
