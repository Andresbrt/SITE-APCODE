import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const posts = getPosts();
export const metadata = pageMetadata({
  title: "Blog",
  description: "Artículos y recursos sobre desarrollo de software, automatización e integraciones.",
  path: "/blog",
  noindex: posts.length === 0,
});

export default function BlogPage() {
  return (
    <>
      <PageHeader title="Blog" crumbs={[{ name: "Blog", path: "/blog" }]} />
      <div className="mx-auto max-w-3xl px-6 py-16">
        {posts.length ? (
          <ul className="space-y-8">
            {posts.map((p) => (
              <li key={p.slug}>
                <time dateTime={p.date} className="text-sm text-muted">{p.date}</time>
                <h2 className="text-2xl font-semibold"><Link href={`/blog/${p.slug}`} className="hover:text-lime">{p.title}</Link></h2>
                <p className="mt-2 text-muted">{p.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title="Aún no hay artículos" text="Publicaremos aquí recursos y artículos cuando tengamos contenido para compartir." />
        )}
      </div>
    </>
  );
}
