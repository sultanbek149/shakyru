import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shaqyru.local"),
  title: {
    default: "Shaqyru.kz — Тойға арналған онлайн шақыру",
    template: "%s | Shaqyru.kz",
  },
  description:
    "Тойыңызға арналған әсем электронды шақыруды 5 минутта жасап беріңіз. Үйлену тойы, қыз ұзату, сүндет той, мерейтой — 500-ден астам үлгі.",
  keywords: [
    "тойға шақыру", "электронды шақыру", "shaqyru", "үйлену тойы",
    "қыз ұзату", "сүндет той", "онлайн шақыру",
  ],
  openGraph: {
    title: "Shaqyru.kz — Тойға арналған онлайн шақыру",
    description: "Әсем электронды той шақыруды 5 минутта жасаңыз.",
    type: "website",
    locale: "kk_KZ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="kk"
      className={`${playfair.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-ink">{children}</body>
    </html>
  );
}
