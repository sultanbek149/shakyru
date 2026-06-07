import Link from "next/link";
import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import OrnamentDivider from "@/components/OrnamentDivider";

const plans = [
  {
    name: "Негізгі шақыру",
    price: "3 900 ₸",
    highlight: false,
    features: [
      "Дайын әсем дизайн",
      "Кері санақ (countdown)",
      "Мекенжай мен 2GIS картасы",
      "Фотогалерея",
      "Шексіз бөлісу",
    ],
  },
  {
    name: "Атаулы шақыру",
    price: "5 900 ₸",
    highlight: true,
    features: [
      "Негізгі тарифтегінің бәрі",
      "Әр қонаққа есімімен шақыру",
      "RSVP — қатысуды растау",
      "Тілек қалдыру қабырғасы",
      "Фондық ән",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-sand/50 py-20">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Бағалар
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
            Қарапайым әрі қолжетімді
          </h2>
          <OrnamentDivider className="mt-5" />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={`relative h-full rounded-3xl border p-8 shadow-card ${
                  p.highlight
                    ? "border-gold bg-emerald text-cream"
                    : "border-gold/15 bg-white text-ink"
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 right-8 rounded-full bg-gold px-4 py-1 text-xs font-bold text-emerald-deep">
                    Танымал
                  </span>
                )}
                <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                <div className="mt-3 font-display text-4xl font-bold">
                  {p.price}
                  <span className={`ml-1 text-sm font-normal ${p.highlight ? "text-cream/70" : "text-muted"}`}>
                    / шақыру
                  </span>
                </div>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check size={18} className={p.highlight ? "text-gold" : "text-emerald"} />
                      <span className={p.highlight ? "text-cream/90" : "text-ink/80"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/tandau"
                  className={`mt-8 block rounded-full px-6 py-3.5 text-center text-base font-semibold transition-transform hover:-translate-y-0.5 ${
                    p.highlight
                      ? "bg-gold text-emerald-deep"
                      : "bg-emerald text-cream"
                  }`}
                >
                  Тапсырыс беру
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted">
          Қонақтардың есімдерін жекелеп қосу — қосымша +2 000 ₸.
        </p>
      </div>
    </section>
  );
}
