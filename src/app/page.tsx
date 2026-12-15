import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Section } from "@/components/Section";
import { Values } from "@/components/Values";
import { ProjectCard } from "@/components/ProjectCard";
import { CtaBanner } from "@/components/CtaBanner";
import { es } from "@/content/es";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Desarrollo de software a la medida",
  description: "AP Code Solutions desarrolla sitios web, software a la medida, automatizaciones e integraciones para proyectos de distintos tamaños.",
  path: "/",
});

export default function HomePage() {
  const projects = getProjects().slice(0, 3);
  return (
    <>
      <Hero />
      <Process />
      {projects.length > 0 && (
        <Section id="proyectos" title="Casos de éxito">
          <ul className={projects.length === 1 ? "grid gap-6" : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"}>{projects.map((p) => <ProjectCard key={p.slug} p={p} featured={projects.length === 1} />)}</ul>
        </Section>
      )}
      <Section id="nosotros" title={es.about.title}>
        <div className="mb-8 max-w-3xl space-y-4 text-lg text-muted">{es.about.paragraphs.map((t) => <p key={t}>{t}</p>)}</div>
        <Values />
        <p className="mt-8"><Link href="/nosotros" className="text-lime hover:underline">Conocer más sobre nosotros →</Link></p>
      </Section>
      <CtaBanner />
    </>
  );
}
