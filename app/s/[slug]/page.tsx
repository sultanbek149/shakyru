import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findOrderBySlug } from "@/lib/db";
import { categoryTitle } from "@/lib/categories";
import InvitationView from "@/components/invite/InvitationView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const inv = await findOrderBySlug(slug);
  if (!inv) return { title: "Шақыру табылмады" };
  const title = `${inv.honoreeNames} — ${categoryTitle(inv.category)}`;
  return {
    title,
    description: inv.greeting || `${inv.honoreeNames} тойына шақыру`,
    openGraph: {
      title,
      description: inv.greeting || `${inv.honoreeNames} тойына шақыру`,
      images: inv.photos.slice(0, 1),
    },
  };
}

export default async function InvitationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const inv = await findOrderBySlug(slug);
  if (!inv) notFound();
  return <InvitationView invitation={inv} />;
}
