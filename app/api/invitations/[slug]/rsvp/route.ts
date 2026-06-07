import { NextResponse } from "next/server";
import { appendRsvp, listRsvps, findOrderBySlug } from "@/lib/db";
import { id } from "@/lib/slug";
import type { Rsvp, RsvpStatus } from "@/lib/types";

const VALID: RsvpStatus[] = ["coming", "with_partner", "declined"];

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
  const status = body.status as RsvpStatus;
  if (!name || !VALID.includes(status)) {
    return NextResponse.json({ error: "Деректер толық емес" }, { status: 400 });
  }

  const rsvp: Rsvp = {
    id: id("rsvp_"),
    slug,
    name,
    status,
    createdAt: new Date().toISOString(),
  };
  await appendRsvp(rsvp);
  return NextResponse.json(rsvp, { status: 201 });
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  return NextResponse.json(await listRsvps(slug));
}
