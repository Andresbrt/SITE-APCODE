import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { EmptyState } from "@/components/EmptyState";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const projects = getProjects();
export const metadata = pageMetadata({
  title: "Proyectos",
  description: "Conoce el proyecto web de Grupo AAA en el portafolio de AP Code Solutions.",
  path: "/proyectos",
  noindex: projects.length === 0,
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Proyectos" intro="Conoce los proyectos web de AP Code Solutions." crumbs={[{ name: "Proyectos", path: "/proyectos" }]} />
      <div className="mx-auto max-w-6xl px-6 py-16">
        {projects.length ? (
          <ul className={projects.length === 1 ? "grid gap-6" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>{projects.map((p) => <ProjectCard key={p.slug} p={p} featured={projects.length === 1} as="h2" priority />)}</ul>
        ) : (
          <EmptyState title="Estamos preparando esta sección" text="Publicaremos aquí los proyectos que nuestros clientes autoricen mostrar. Mientras tanto, cuéntanos qué necesitas." />
        )}
      </div>
    </>
  );
}
