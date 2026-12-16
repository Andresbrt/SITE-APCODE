import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/CtaBanner";
import { CaseStory } from "@/components/CaseStory";
import { getProject, getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { safeExternalUrl } from "@/lib/validation";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
// Con lista vacía Next devuelve 404 en esta ruta; se activa al publicar un proyecto.
export const generateStaticParams = () => getProjects().map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? pageMetadata({ title: p.name, description: p.summary, path: `/proyectos/${p.slug}` }) : {};
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const externalUrl = p.url ? safeExternalUrl(p.url) : null;
  return (
    <>
      <PageHeader
        title={p.name}
        intro={p.summary}
        crumbs={[{ name: "Proyectos", path: "/proyectos" }, { name: p.name, path: `/proyectos/${p.slug}` }]}
        actions={externalUrl && (
          <a href={externalUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-lime px-6 py-3 font-semibold text-black hover:bg-lime-dark">
            Visitar sitio web<span className="sr-only"> de {p.name} (se abre en una nueva pestaña)</span> <span aria-hidden="true">↗</span>
          </a>
        )}
      />
      <CaseStory project={p} />
      {p.preview && (
        <Section id="vistas" title="Vistas del sitio">
          <div className="grid items-start gap-6 md:grid-cols-[3fr_1fr]">
            <figure>
              <Image src={p.preview.desktop} alt={`Portada de ${p.name} en escritorio`} width={1280} height={720} className="h-auto w-full rounded-xl border border-border" />
              <figcaption className="mt-2 text-sm text-muted">Escritorio</figcaption>
            </figure>
            {p.preview.mobile && (
              <figure className="max-w-56">
                <Image src={p.preview.mobile} alt={`Portada de ${p.name} en móvil`} width={390} height={844} className="h-auto w-full rounded-xl border border-border" />
                <figcaption className="mt-2 text-sm text-muted">Móvil</figcaption>
              </figure>
            )}
          </div>
        </Section>
      )}
      {p.technologies?.length ? <Section id="tec" title="Tecnologías"><p className="text-muted">{p.technologies.join(" · ")}</p></Section> : null}
      {p.images?.length ? (
        <Section id="imagenes" title="Capturas">
          <ul className="grid gap-6 sm:grid-cols-2">{p.images.map((i) => <li key={i.src}><Image src={i.src} alt={i.alt} width={i.width} height={i.height} className="rounded-xl border border-border" /></li>)}</ul>
        </Section>
      ) : null}
      <CtaBanner />
    </>
  );
}
