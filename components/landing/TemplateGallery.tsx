"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, ArrowRight } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import OrnamentDivider from "@/components/OrnamentDivider";
import { templates } from "@/lib/templates";
import { categories, categoryTitle } from "@/lib/categories";
import { formatPrice } from "@/lib/format";
import type { CategorySlug } from "@/lib/types";

type Filter = "all" | CategorySlug;

export default function TemplateGallery() {
  const [filter, setFilter] = useState<Filter>("all");

  const shown = filter === "all" ? templates : templates.filter((t) => t.category === filter);

  return (
    <section id="templates" className="bg-sand/50 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Сайт шақыру үлгілері
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
            Әсем дайын үлгілер
          </h2>
          <OrnamentDivider className="mt-5" />
        </div>

        {/* filter chips */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Chip active={filter === "all"} onClick={() => setFilter("all")}>
            Барлығы
          </Chip>
          {categories.map((c) => (
            <Chip key={c.slug} active={filter === c.slug} onClick={() => setFilter(c.slug)}>
              {c.title}
            </Chip>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((t) => (
            <Link
              key={t.id}
              href={`/builder?template=${t.id}`}
              className="group overflow-hidden rounded-2xl border border-gold/15 bg-white shadow-soft transition-transform hover:-translate-y-1.5"
            >
              <div className="relative h-60 overflow-hidden">
                <SafeImage
                  src={t.previewImg}
                  alt={t.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  fallbackLabel={t.code}
                />
                <span className="absolute left-3 top-3 rounded-full bg-emerald/90 px-3 py-1 text-xs font-semibold text-cream">
                  {t.code}
                </span>
                {t.popular && (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-emerald-deep">
                    <Star size={12} /> Танымал
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between p-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">{t.title}</h3>
                  <p className="text-xs text-muted">{categoryTitle(t.category)}</p>
                </div>
                <div className="text-right">
                  <div className="font-display text-base font-bold text-emerald">
                    {formatPrice(t.price)}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold">
                    Таңдау <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/tandau"
            className="inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-white px-7 py-3.5 text-base font-semibold text-emerald shadow-soft transition-colors hover:border-emerald/50"
          >
            🎉 Барлық үлгілерді көру
          </Link>
        </div>
      </div>
    </section>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? "bg-emerald text-cream shadow-soft"
          : "border border-gold/25 bg-white text-ink/70 hover:text-emerald"
      }`}
    >
      {children}
    </button>
  );
}
