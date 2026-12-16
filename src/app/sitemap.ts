import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { canonicalPath } from "@/lib/seo";
import { getProjects } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const u = (p: string, priority: number) => ({
    url: `${siteConfig.url}${canonicalPath(p)}`,
    lastModified,
    priority,
    changeFrequency: "monthly" as const,
  });
  return [
    u("/", 1), u("/nosotros", 0.6), u("/contacto", 0.8),
    // Servicios y blog: rutas en src/app/_pendientes. Al activarlas, añade aquí sus URLs (ver README).
    ...(getProjects().length ? [u("/proyectos", 0.7), ...getProjects().map((p) => u(`/proyectos/${p.slug}`, 0.6))] : []),
  ];
}
