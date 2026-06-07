import { Suspense } from "react";
import type { Metadata } from "next";
import BuilderWizard from "@/components/builder/BuilderWizard";

export const metadata: Metadata = {
  title: "Шақыру жасау",
  description: "Тойыңызға арналған электронды шақыруды бірнеше қадамда жасаңыз.",
};

export default function BuilderPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cream to-sand/40">
      <Suspense fallback={<div className="py-24 text-center text-muted">Жүктелуде…</div>}>
        <BuilderWizard />
      </Suspense>
    </div>
  );
}
