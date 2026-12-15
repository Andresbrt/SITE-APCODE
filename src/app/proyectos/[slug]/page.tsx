import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/CtaBanner";
import { getProject, getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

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
  return (
    <>
      <PageHeader title={p.name} intro={p.summary} crumbs={[{ name: "Proyectos", path: "/proyectos" }, { name: p.name, path: `/proyectos/${p.slug}` }]} />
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
      {p.challenge && <Section id="reto" title="El reto"><p className="max-w-3xl text-lg text-muted">{p.challenge}</p></Section>}
      {p.solution && <Section id="solucion" title="La solución"><p className="max-w-3xl text-lg text-muted">{p.solution}</p></Section>}
      {p.technologies?.length ? <Section id="tec" title="Tecnologías"><p className="text-muted">{p.technologies.join(" · ")}</p></Section> : null}
      {p.result && <Section id="resultado" title="Resultado"><p className="max-w-3xl text-lg text-muted">{p.result}</p></Section>}
      {p.images?.length ? (
        <Section id="imagenes" title="Capturas">
          <ul className="grid gap-6 sm:grid-cols-2">{p.images.map((i) => <li key={i.src}><Image src={i.src} alt={i.alt} width={i.width} height={i.height} className="rounded-xl border border-border" /></li>)}</ul>
        </Section>
      ) : null}
      {p.url && <p className="mx-auto max-w-6xl px-6"><a className="text-lime hover:underline" href={p.url} rel="noopener noreferrer">Visitar el proyecto →</a></p>}
      <CtaBanner />
    </>
  );
}
