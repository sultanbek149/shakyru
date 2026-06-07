"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Clock, Layers, MapPin } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import { u, photoPool } from "@/lib/images";

const stats = [
  { icon: Layers, value: "500+", label: "дайын үлгі" },
  { icon: Clock, value: "5 мин", label: "ішінде дайын" },
  { icon: MapPin, value: "Қазақстан", label: "бойынша" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      {/* soft gradient blobs + ornament dots */}
      <div className="pointer-events-none absolute inset-0 bg-ornament opacity-60" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-emerald/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        {/* copy */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald"
          >
            <Sparkles size={14} className="text-gold" />
            Электронды той шақыру
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 font-display text-4xl font-bold leading-[1.08] text-ink sm:text-5xl lg:text-6xl"
          >
            Тойыңызға арналған шақыруды —{" "}
            <span className="text-gradient-gold">5 минутта</span> жасап береміз!
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-5 max-w-md text-lg leading-relaxed text-muted"
          >
            500-ден астам тегін және ақылы үлгі. Үйлену тойы, қыз ұзату, сүндет той,
            мерейтой — кез келген қуанышыңызға әсем шақыру дайын.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/tandau"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald px-7 py-3.5 text-base font-semibold text-cream shadow-card transition-transform hover:-translate-y-0.5 hover:bg-emerald-deep"
            >
              🚀 Тойға шақыру жасау
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#templates"
              className="inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-white/70 px-7 py-3.5 text-base font-semibold text-emerald transition-colors hover:border-emerald/50"
            >
              Үлгілерді көру
            </Link>
          </motion.div>

          <div className="mt-10 flex gap-8">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-2.5">
                <s.icon size={20} className="text-gold" />
                <div>
                  <div className="font-display text-lg font-bold text-ink">{s.value}</div>
                  <div className="text-xs text-muted">{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* floating invitation cards */}
        <div className="relative mx-auto h-[440px] w-full max-w-sm md:h-[520px]">
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="absolute left-0 top-8 w-52 animate-float overflow-hidden rounded-[1.6rem] border-4 border-white bg-white shadow-card sm:w-60"
          >
            <div className="relative h-72 sm:h-80">
              <SafeImage src={u(photoPool.wedding[0], 600)} alt="Үйлену тойы шақыруы" fill className="object-cover" fallbackLabel="Үйлену тойы" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-emerald-deep/90 to-transparent p-4 text-cream">
                <p className="font-display text-lg">Асель & Арман</p>
                <p className="text-xs text-cream/80">15 тамыз · Үйлену тойы</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 7 }}
            animate={{ opacity: 1, y: 0, rotate: 7 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="absolute right-0 top-24 w-52 overflow-hidden rounded-[1.6rem] border-4 border-white bg-white shadow-card sm:w-60"
            style={{ animation: "float 7s ease-in-out 1.2s infinite" }}
          >
            <div className="relative h-72 sm:h-80">
              <SafeImage src={u(photoPool.flowers[1], 600)} alt="Қыз ұзату шақыруы" fill className="object-cover" fallbackLabel="Қыз ұзату" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3a1f2c]/90 to-transparent p-4 text-cream">
                <p className="font-display text-lg">Аяулы қызымыз</p>
                <p className="text-xs text-cream/80">Қыз ұзату салтанаты</p>
              </div>
            </div>
          </motion.div>

          <div className="absolute left-1/2 top-2 -translate-x-1/2 rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-emerald-deep shadow-soft">
            ✨ 3 900 ₸-ден
          </div>
        </div>
      </div>
    </section>
  );
}
