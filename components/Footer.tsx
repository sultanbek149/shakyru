import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import OrnamentDivider from "./OrnamentDivider";

const PHONE = "+7 706 640-36-55";
const PHONE_HREF = "tel:+77066403655";

const socials = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.6.22 1 .48 1.4.9.43.4.7.8.92 1.4.17.4.36 1 .42 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 1.8-.42 2.2a3.7 3.7 0 0 1-.92 1.4c-.4.43-.8.7-1.4.92-.4.17-1 .36-2.2.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.25-2.2-.42a3.7 3.7 0 0 1-1.4-.92 3.7 3.7 0 0 1-.92-1.4c-.17-.4-.36-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-1.8.42-2.2.22-.6.48-1 .92-1.4.4-.43.8-.7 1.4-.92.4-.17 1-.36 2.2-.42C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.07-.9.04-1.4.2-1.7.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.12.3-.28.8-.32 1.7C3.2 9 3.2 9.4 3.2 12s0 3 .07 4.1c.04.9.2 1.4.32 1.7.17.43.37.74.69 1.06.32.32.63.52 1.06.69.3.12.8.28 1.7.32 1.2.07 1.6.07 4.7.07s3.5 0 4.7-.07c.9-.04 1.4-.2 1.7-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.12-.3.28-.8.32-1.7.07-1.1.07-1.5.07-4.1s0-3-.07-4.1c-.04-.9-.2-1.4-.32-1.7a2.9 2.9 0 0 0-.69-1.06 2.9 2.9 0 0 0-1.06-.69c-.3-.12-.8-.28-1.7-.32C15.5 4 15.1 4 12 4zm0 3.06A4.94 4.94 0 1 1 12 17a4.94 4.94 0 0 1 0-9.88zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28zM17.4 6a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3z",
  },
  {
    label: "Telegram",
    href: "https://t.me",
    path: "M21.8 4.2 2.9 11.5c-1.1.4-1.1 1.1-.2 1.3l4.6 1.4 1.8 5.6c.2.5.4.7.8.7.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.5c.3-1.2-.5-1.8-1.6-1.3zM7.5 13.7l9.7-6.1c.5-.3.9-.1.5.2l-7.8 7.1-.3 3.2-1.3-4.4z",
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    path: "M16.6 2h-3v13.2a2.3 2.3 0 1 1-2.3-2.3c.2 0 .5 0 .7.1V9.9a5.6 5.6 0 0 0-.7-.05 5.4 5.4 0 1 0 5.4 5.4V8.4a7 7 0 0 0 4 1.3V6.6a4 4 0 0 1-4-4z",
  },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-emerald-deep text-cream">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <OrnamentDivider className="mb-10 text-gold" />

        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <span className="font-display text-2xl font-semibold">
              Shaqyru<span className="text-gold">.kz</span>
            </span>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/70">
              Тойыңызға арналған әсем электронды шақыруды бес минутта жасап
              береміз. Қазақстан бойынша қызмет көрсетеміз.
            </p>
            <div className="mt-5 flex items-center gap-2 text-sm text-cream/80">
              <MapPin size={16} className="text-gold" />
              Қазақстан бойынша
            </div>
            <a
              href={PHONE_HREF}
              className="mt-2 flex items-center gap-2 text-sm text-cream/80 hover:text-gold"
            >
              <Phone size={16} className="text-gold" />
              {PHONE}
            </a>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">
              Бөлімдер
            </h4>
            <ul className="space-y-2 text-sm text-cream/75">
              <li><Link href="/tandau" className="hover:text-gold">Шақыру жасау</Link></li>
              <li><Link href="/ander" className="hover:text-gold">Той әндері</Link></li>
              <li><Link href="/toi-jaily" className="hover:text-gold">Той жайлы</Link></li>
              <li><Link href="/admin" className="hover:text-gold">Әкімші панелі</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gold">
              Әлеуметтік желілер
            </h4>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 hover:bg-gold hover:text-emerald-deep"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/55 sm:flex-row">
          <span>© {new Date().getFullYear()} Shaqyru.kz — Барлық құқық қорғалған.</span>
          <span>Махаббатпен жасалды ♥</span>
        </div>
      </div>
    </footer>
  );
}
