import type { Metadata } from "next";
import OrnamentDivider from "@/components/OrnamentDivider";
import SongCatalog from "@/components/SongCatalog";

export const metadata: Metadata = {
  title: "Той әндері",
  description: "Тойға арналған әсем әндер каталогы: лирика, салт-дәстүр, күй, заманауи.",
};

export default function AnderPage() {
  return (
    <div className="bg-cream">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-ornament opacity-50" />
        <div className="relative mx-auto max-w-3xl px-5 py-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            Әндер
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-ink sm:text-5xl">
            Тойға арналған әндер
          </h1>
          <p className="mt-4 text-muted">
            Шақыруыңызға жарасатын әнді таңдаңыз — лирикадан күйге дейін.
          </p>
          <OrnamentDivider className="mt-6" />
        </div>
      </section>
      <SongCatalog />
    </div>
  );
}
