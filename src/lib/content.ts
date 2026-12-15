import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { posts } from "@/content/posts";
import { mainNav, siteConfig } from "@/config/site";

export const getServices = () => siteConfig.showServices ? services.filter((s) => s.confirmed) : [];
export const getService = (slug: string) => getServices().find((s) => s.slug === slug);
export const getProjects = () => projects.filter((p) => p.published);
export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);
export const getPosts = () =>
  posts.filter((p) => p.published).sort((a, b) => b.date.localeCompare(a.date));
export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);

/** Enlaces del menú: oculta secciones sin contenido real. */
export function getNav() {
  return mainNav
    .filter((i) => !("requires" in i) || (i.requires === "projects" ? getProjects().length : getPosts().length) > 0)
    .map(({ href, label }) => ({ href, label }));
}
