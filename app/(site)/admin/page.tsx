import Link from "next/link";
import type { Metadata } from "next";
import { listOrders, listRsvps, listWishes } from "@/lib/db";
import { categoryTitle } from "@/lib/categories";
import { formatDateTime, formatPrice } from "@/lib/format";
import type { RsvpStatus } from "@/lib/types";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Әкімші панелі", robots: { index: false } };

const rsvpLabel: Record<RsvpStatus, string> = {
  coming: "Келемін",
  with_partner: "Жұбайыммен",
  declined: "Келмеймін",
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const { key } = await searchParams;
  const ok = key === (process.env.ADMIN_KEY ?? "admin");

  if (!ok) {
    return (
      <div className="mx-auto flex max-w-sm flex-col items-center px-5 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-ink">Әкімші панелі</h1>
        <p className="mt-2 text-sm text-muted">Кіру кілтін енгізіңіз.</p>
        <form className="mt-6 flex w-full gap-2" method="get">
          <input
            name="key"
            placeholder="Кілт"
            className="flex-1 rounded-xl border border-gold/25 bg-white px-4 py-3 outline-none focus:border-emerald"
          />
          <button className="rounded-xl bg-emerald px-5 py-3 font-semibold text-cream">Кіру</button>
        </form>
        <p className="mt-3 text-xs text-muted">Әдепкі кілт: admin</p>
      </div>
    );
  }

  const [orders, rsvps, wishes] = await Promise.all([
    listOrders(),
    listRsvps(),
    listWishes(),
  ]);
  const revenue = orders.reduce((s, o) => s + o.priceTotal, 0);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="font-display text-3xl font-bold text-ink">Әкімші панелі</h1>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat label="Тапсырыстар" value={String(orders.length)} />
        <Stat label="RSVP жауаптары" value={String(rsvps.length)} />
        <Stat label="Тілектер" value={String(wishes.length)} />
        <Stat label="Жалпы сома" value={formatPrice(revenue)} />
      </div>

      <h2 className="mt-12 font-display text-xl font-bold text-ink">Тапсырыстар</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-gold/15 bg-white shadow-soft">
        <table className="w-full text-sm">
          <thead className="bg-sand/60 text-left text-muted">
            <tr>
              <Th>Күні</Th><Th>Той иелері</Th><Th>Түрі</Th><Th>Той күні</Th>
              <Th>Тапсырыс беруші</Th><Th>Сома</Th><Th>Шақыру</Th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 && (
              <tr><td colSpan={7} className="p-6 text-center text-muted">Әзірге тапсырыс жоқ</td></tr>
            )}
            {orders.map((o) => (
              <tr key={o.id} className="border-t border-gold/10">
                <Td>{formatDateTime(o.createdAt)}</Td>
                <Td className="font-medium text-ink">{o.honoreeNames}</Td>
                <Td>{categoryTitle(o.category)}</Td>
                <Td>{o.date}</Td>
                <Td>{o.customerName}<br /><span className="text-xs text-muted">{o.customerPhone}</span></Td>
                <Td className="font-semibold text-emerald">{formatPrice(o.priceTotal)}</Td>
                <Td>
                  <Link href={`/s/${o.slug}`} className="font-semibold text-gold hover:underline" target="_blank">
                    Ашу ↗
                  </Link>
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-xl font-bold text-ink">RSVP жауаптары</h2>
          <div className="mt-4 space-y-2">
            {rsvps.length === 0 && <p className="text-sm text-muted">Жауаптар жоқ</p>}
            {rsvps.slice().reverse().map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-xl border border-gold/15 bg-white p-3 text-sm shadow-soft">
                <div>
                  <span className="font-medium text-ink">{r.name}</span>
                  <span className="ml-2 text-xs text-muted">/{r.slug}</span>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  r.status === "declined" ? "bg-rose/15 text-rose" : "bg-emerald/10 text-emerald"
                }`}>
                  {rsvpLabel[r.status]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-xl font-bold text-ink">Тілектер</h2>
          <div className="mt-4 space-y-2">
            {wishes.length === 0 && <p className="text-sm text-muted">Тілектер жоқ</p>}
            {wishes.slice().reverse().map((w) => (
              <div key={w.id} className="rounded-xl border border-gold/15 bg-white p-3 text-sm shadow-soft">
                <p className="text-ink/80">“{w.message}”</p>
                <p className="mt-1 text-xs font-semibold text-gold">— {w.name} <span className="text-muted">/{w.slug}</span></p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-gold/15 bg-white p-5 shadow-soft">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold text-emerald">{value}</p>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="whitespace-nowrap px-4 py-3 font-semibold">{children}</th>;
}
function Td({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-4 py-3 align-top ${className}`}>{children}</td>;
}
