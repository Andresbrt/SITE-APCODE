import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getPosts, getProjects, getServices } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string, priority: number) => ({ url: `${siteConfig.url}${p}`, priority, changeFrequency: "monthly" as const });
  return [
    u("/", 1), ...(siteConfig.showServices ? [u("/servicios", 0.9)] : []), u("/nosotros", 0.6), u("/contacto", 0.8),
    ...getServices().map((s) => u(`/servicios/${s.slug}`, 0.8)),
    ...(getProjects().length ? [u("/proyectos", 0.7), ...getProjects().map((p) => u(`/proyectos/${p.slug}`, 0.6))] : []),
    ...(getPosts().length ? [u("/blog", 0.6), ...getPosts().map((p) => u(`/blog/${p.slug}`, 0.5))] : []),
  ];
}
