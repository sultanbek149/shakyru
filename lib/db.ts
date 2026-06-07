import { promises as fs } from "fs";
import path from "path";
import os from "os";
import type { Order, Rsvp, Wish } from "./types";

// Lightweight JSON-file store. No native deps -> robust on Windows / local use.
// Locally: <project>/data (persists). On serverless hosts (Vercel/Netlify) the
// project dir is read-only, so we fall back to the OS temp dir to avoid crashes.
// NOTE: temp storage is ephemeral — swap in a real DB (Postgres/KV) for prod data.
const onServerless = Boolean(process.env.VERCEL || process.env.NETLIFY);
const DATA_DIR = onServerless
  ? path.join(os.tmpdir(), "shaqyru-data")
  : path.join(process.cwd(), "data");
type FileName = "orders" | "rsvps" | "wishes";

const locks: Record<string, Promise<unknown>> = {};

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function read<T>(name: FileName): Promise<T[]> {
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, `${name}.json`), "utf8");
    return JSON.parse(raw) as T[];
  } catch {
    return [];
  }
}

async function write<T>(name: FileName, data: T[]): Promise<void> {
  await ensureDir();
  await fs.writeFile(
    path.join(DATA_DIR, `${name}.json`),
    JSON.stringify(data, null, 2),
    "utf8",
  );
}

// Serialize writes per file so concurrent requests don't clobber each other.
function withLock<T>(name: FileName, fn: () => Promise<T>): Promise<T> {
  const prev = locks[name] ?? Promise.resolve();
  const next = prev.then(fn, fn);
  locks[name] = next.catch(() => undefined);
  return next;
}

/* ---------- orders / invitations ---------- */
export async function appendOrder(order: Order): Promise<Order> {
  return withLock("orders", async () => {
    const all = await read<Order>("orders");
    all.push(order);
    await write("orders", all);
    return order;
  });
}

export function listOrders(): Promise<Order[]> {
  return read<Order>("orders");
}

export async function findOrderBySlug(slug: string): Promise<Order | undefined> {
  const all = await read<Order>("orders");
  return all.find((o) => o.slug === slug);
}

/* ---------- rsvps ---------- */
export async function appendRsvp(rsvp: Rsvp): Promise<Rsvp> {
  return withLock("rsvps", async () => {
    const all = await read<Rsvp>("rsvps");
    all.push(rsvp);
    await write("rsvps", all);
    return rsvp;
  });
}

export async function listRsvps(slug?: string): Promise<Rsvp[]> {
  const all = await read<Rsvp>("rsvps");
  return slug ? all.filter((r) => r.slug === slug) : all;
}

/* ---------- wishes ---------- */
export async function appendWish(wish: Wish): Promise<Wish> {
  return withLock("wishes", async () => {
    const all = await read<Wish>("wishes");
    all.push(wish);
    await write("wishes", all);
    return wish;
  });
}

export async function listWishes(slug?: string): Promise<Wish[]> {
  const all = await read<Wish>("wishes");
  return slug ? all.filter((w) => w.slug === slug) : all;
}
