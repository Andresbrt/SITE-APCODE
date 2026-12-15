import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Inicio", path: "/" }, ...items];
  return (
    <nav aria-label="Ruta de navegación" className="text-sm text-muted">
      <JsonLd data={breadcrumbJsonLd(all)} />
      <ol className="flex flex-wrap gap-2">
        {all.map((it, i) => (
          <li key={it.path} className="flex gap-2">
            {i < all.length - 1 ? <Link href={it.path} className="hover:text-lime">{it.name}</Link> : <span aria-current="page">{it.name}</span>}
            {i < all.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
