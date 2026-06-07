import { Star, Quote } from "lucide-react";
import Reveal from "@/components/Reveal";
import OrnamentDivider from "@/components/OrnamentDivider";

const reviews = [
  {
    name: "Айгерім С.",
    city: "Алматы",
    text: "Үйлену тойымызға шақыруды 5 минутта жасап алдым. Қонақтар дизайнын мақтап жатты!",
  },
  {
    name: "Нұрлан Б.",
    city: "Шымкент",
    text: "Қыз ұзатуға тапсырыс бердім — әрі әдемі, әрі арзан. RSVP арқылы қонақ санын білдім.",
  },
  {
    name: "Динара М.",
    city: "Астана",
    text: "Сүндет тойға атаулы шақыру жасадық. Әр қонаққа есімімен барды, өте ыңғайлы екен.",
  },
];

export default function Reviews() {
  return (
    <section className="bg-sand/50 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Пікірлер
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
            Қуанышын бөліскендер
          </h2>
          <OrnamentDivider className="mt-5" />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-gold/15 bg-white p-6 shadow-soft">
                <Quote className="text-gold/40" size={30} />
                <p className="mt-3 text-sm leading-relaxed text-ink/80">“{r.text}”</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald font-display text-lg font-semibold text-gold">
                    {r.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-medium text-ink">{r.name}</p>
                    <p className="text-xs text-muted">{r.city}</p>
                  </div>
                  <div className="ml-auto flex gap-0.5 text-gold">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} size={14} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
