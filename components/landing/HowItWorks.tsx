import Reveal from "@/components/Reveal";
import OrnamentDivider from "@/components/OrnamentDivider";
import { MousePointerClick, Palette, PencilLine, Share2 } from "lucide-react";

const steps = [
  { icon: MousePointerClick, title: "Той түрін таңдаңыз", text: "Үйлену, қыз ұзату, сүндет той немесе басқа қуанышты таңдаңыз." },
  { icon: Palette, title: "Үлгіні таңдаңыз", text: "500-ден астам әсем дизайн ішінен ұнағанын таңдаңыз." },
  { icon: PencilLine, title: "Мәліметті толтырыңыз", text: "Есімдер, күн, мекенжай мен тілегіңізді жазыңыз." },
  { icon: Share2, title: "Бөлісіңіз", text: "Дайын сілтемені WhatsApp пен Instagram арқылы жіберіңіз." },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <Reveal className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
          Қалай жұмыс істейді
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
          Бар болғаны 4 қадам
        </h2>
        <OrnamentDivider className="mt-5" />
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <div className="relative h-full rounded-2xl border border-gold/15 bg-white p-6 shadow-soft">
              <span className="absolute right-5 top-4 font-display text-4xl font-bold text-sand">
                0{i + 1}
              </span>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald text-gold">
                <s.icon size={22} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
