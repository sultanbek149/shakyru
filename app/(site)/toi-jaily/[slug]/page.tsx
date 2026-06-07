import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import OrnamentDivider from "@/components/OrnamentDivider";
import { posts, postBySlug } from "@/lib/posts";
import { formatDateKz } from "@/lib/format";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug(slug);
  return post
    ? { title: post.title, description: post.excerpt }
    : { title: "Мақала табылмады" };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();

  return (
    <article className="bg-cream">
      <div className="mx-auto max-w-3xl px-5 py-12">
        <Link href="/toi-jaily" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald">
          <ArrowLeft size={16} /> Барлық мақалалар
        </Link>

        <span className="mt-6 block text-sm text-gold">{formatDateKz(post.date)}</span>
        <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
          {post.title}
        </h1>

        <div className="relative mt-6 h-64 overflow-hidden rounded-3xl sm:h-80">
          <SafeImage src={post.image} alt={post.title} fill className="object-cover" fallbackLabel="Той жайлы" />
        </div>

        <OrnamentDivider className="my-8" />

        <div className="space-y-5 text-lg leading-relaxed text-ink/85">
          {post.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-emerald p-8 text-center text-cream">
          <h3 className="font-display text-2xl font-bold">Тойыңызға шақыру керек пе?</h3>
          <p className="mt-2 text-cream/75">5 минутта әсем шақыру жасаңыз.</p>
          <Link href="/tandau" className="mt-5 inline-block rounded-full bg-gold px-7 py-3 font-semibold text-emerald-deep">
            🚀 Шақыру жасау
          </Link>
        </div>
      </div>
    </article>
  );
}
