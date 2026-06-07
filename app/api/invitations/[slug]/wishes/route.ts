import { NextResponse } from "next/server";
import { appendWish, listWishes, findOrderBySlug } from "@/lib/db";
import { id } from "@/lib/slug";
import type { Wish } from "@/lib/types";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  if (!(await findOrderBySlug(slug))) {
    return NextResponse.json({ error: "Шақыру табылмады" }, { status: 404 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Қате сұраныс" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const message = String(body.message ?? "").trim();
  if (!name || !message) {
    return NextResponse.json({ error: "Деректер толық емес" }, { status: 400 });
  }

  const wish: Wish = {
    id: id("wish_"),
    slug,
    name,
    message,
    createdAt: new Date().toISOString(),
  };
  await appendWish(wish);
  return NextResponse.json(wish, { status: 201 });
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const wishes = await listWishes(slug);
  return NextResponse.json(wishes.reverse());
}
