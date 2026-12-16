import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CtaBanner } from "@/components/CtaBanner";
import { getPost, getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  return p ? pageMetadata({ title: p.title, description: p.description, path: `/blog/${p.slug}` }) : {};
}

export default async function PostPage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageHeader title={p.title} intro={p.description} crumbs={[{ name: "Blog", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }]} />
      <article className="mx-auto max-w-3xl space-y-5 px-6 py-16 text-lg text-muted">
        <time dateTime={p.date} className="text-sm">{p.date}</time>
        {p.body.map((t, i) => <p key={i}>{t}</p>)}
      </article>
      <CtaBanner />
    </>
  );
}
