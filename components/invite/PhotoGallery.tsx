"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SafeImage from "@/components/SafeImage";

export default function PhotoGallery({ photos }: { photos: string[] }) {
  const [i, setI] = useState(0);
  if (!photos.length) return null;

  const go = (d: number) => setI((p) => (p + d + photos.length) % photos.length);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--inv-accent)]/25">
      <div className="relative aspect-[4/5]">
        <SafeImage
          key={i}
          src={photos[i]}
          alt={`Фото ${i + 1}`}
          fill
          className="object-cover"
          fallbackLabel="shaqyru"
        />
      </div>

      {photos.length > 1 && (
        <>
          <button
            onClick={() => go(-1)}
            aria-label="Алдыңғы"
            className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white backdrop-blur hover:bg-black/60"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Келесі"
            className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white backdrop-blur hover:bg-black/60"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {photos.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Фото ${k + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  k === i ? "w-5 bg-white" : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
