import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function CTASection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-emerald px-8 py-14 text-center shadow-card sm:px-16">
          <div className="pointer-events-none absolute inset-0 bg-ornament opacity-20" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold/20 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold leading-tight text-cream sm:text-4xl">
              Тойыңызды ұмытылмас етіңіз
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-cream/75">
              Дәл қазір әсем шақыру жасап, қонақтарыңызды қуантыңыз. Бар болғаны 5 минут!
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/tandau"
                className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-emerald-deep transition-transform hover:-translate-y-0.5"
              >
                🚀 Тойға шақыру жасау
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="https://wa.me/77066403655"
                className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 text-base font-semibold text-cream transition-colors hover:bg-cream/10"
              >
                <Phone size={18} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
