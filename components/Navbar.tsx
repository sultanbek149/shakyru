"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Басты бет" },
  { href: "/tandau", label: "Үлгілер" },
  { href: "/ander", label: "Әндер" },
  { href: "/toi-jaily", label: "Той жайлы" },
];

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald text-gold shadow-soft">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M12 2l3 7 7 .5-5.5 4.5L18 21l-6-4-6 4 1.5-7L2 9.5 9 9l3-7z" fill="currentColor" />
        </svg>
      </span>
      <span className="font-display text-xl font-semibold tracking-tight text-ink">
        Shaqyru<span className="text-gold">.kz</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? "glass border-b border-gold/15 shadow-soft" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink/75 transition-colors hover:text-emerald"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/tandau"
            className="rounded-full bg-emerald px-5 py-2.5 text-sm font-semibold text-cream shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-emerald-deep"
          >
            Шақыру жасау
          </Link>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg text-emerald md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Мәзір"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="glass border-t border-gold/15 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-ink/80 hover:bg-sand"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/tandau"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full bg-emerald px-5 py-3 text-center text-sm font-semibold text-cream"
            >
              Шақыру жасау
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
