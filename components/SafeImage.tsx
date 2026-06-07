"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type Props = ImageProps & { fallbackLabel?: string };

// next/image wrapper that swaps to a themed gradient if the remote photo 404s,
// so the layout always looks intentional even offline.
export default function SafeImage({ fallbackLabel, alt, className, ...rest }: Props) {
  const [err, setErr] = useState(false);
  const isFill = "fill" in rest && rest.fill;

  if (err) {
    return (
      <div
        className={`flex items-center justify-center bg-[linear-gradient(135deg,#0e3b33,#0a2a24_55%,#bf9b49)] ${
          isFill ? "absolute inset-0 h-full w-full" : ""
        } ${className ?? ""}`}
        style={
          !isFill
            ? { width: rest.width as number, height: rest.height as number }
            : undefined
        }
      >
        <span className="font-display text-xs uppercase tracking-[0.35em] text-gold-light/80">
          {fallbackLabel ?? "shaqyru"}
        </span>
      </div>
    );
  }

  const sizes = isFill && !rest.sizes ? "(max-width: 768px) 100vw, 33vw" : rest.sizes;

  return (
    <Image
      alt={alt}
      className={className}
      onError={() => setErr(true)}
      {...rest}
      sizes={sizes}
    />
  );
}
