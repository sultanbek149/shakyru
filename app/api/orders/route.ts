import { NextResponse } from "next/server";
import { appendOrder, listOrders } from "@/lib/db";
import { makeSlug, id } from "@/lib/slug";
import { templateById } from "@/lib/templates";
import type { CategorySlug, Order, ThemeKey } from "@/lib/types";

const BASE_PRICE = 3900;
const NAME_PRICE = 2000;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Қате сұраныс" }, { status: 400 });
  }

  const honoreeNames = String(body.honoreeNames ?? "").trim();
  const date = String(body.date ?? "").trim();
  if (!honoreeNames || !date) {
    return NextResponse.json(
      { error: "Есім мен той күнін толтырыңыз" },
      { status: 400 },
    );
  }

  const templateId = String(body.templateId ?? "");
  const tpl = templateById(templateId);
  const addGuestNames = Boolean(body.addGuestNames);

  const photos = Array.isArray(body.photos)
    ? (body.photos as unknown[]).map(String).filter(Boolean)
    : [];
  const phones = Array.isArray(body.phones)
    ? (body.phones as unknown[]).map(String).map((p) => p.trim()).filter(Boolean)
    : [];

  const order: Order = {
    id: id("ord_"),
    slug: makeSlug(honoreeNames),
    templateId,
    theme: (body.theme as ThemeKey) ?? tpl?.theme ?? "emerald",
    category: (body.category as CategorySlug) ?? tpl?.category ?? "uilenu",
    eventTitle: String(body.eventTitle ?? "").trim(),
    hostNames: String(body.hostNames ?? "").trim(),
    honoreeNames,
    greeting: String(body.greeting ?? "").trim(),
    date,
    time: String(body.time ?? "18:00").trim(),
    venueName: String(body.venueName ?? "").trim(),
    address: String(body.address ?? "").trim(),
    mapUrl: String(body.mapUrl ?? "").trim(),
    phones,
    photos,
    songId: body.songId ? String(body.songId) : null,
    addGuestNames,
    createdAt: new Date().toISOString(),
    status: "new",
    customerName: String(body.customerName ?? "").trim(),
    customerPhone: String(body.customerPhone ?? "").trim(),
    priceTotal: BASE_PRICE + (addGuestNames ? NAME_PRICE : 0),
  };

  await appendOrder(order);
  return NextResponse.json({ slug: order.slug }, { status: 201 });
}

export async function GET(req: Request) {
  const key = new URL(req.url).searchParams.get("key");
  if (key !== (process.env.ADMIN_KEY ?? "admin")) {
    return NextResponse.json({ error: "Рұқсат жоқ" }, { status: 401 });
  }
  const orders = await listOrders();
  return NextResponse.json(orders.reverse());
}
