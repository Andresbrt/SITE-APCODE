import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/CtaBanner";
import { LinkButton } from "@/components/LinkButton";
import { ServiceIllustration } from "@/components/services/ServiceIllustration";
import { GlowCard } from "@/components/services/GlowTracker";
import { JsonLd } from "@/components/JsonLd";
import { getService, getServices } from "@/lib/content";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getServices().map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.seoDescription, path: `/servicios/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = s.related.map(getService).filter((x) => !!x);
  return (
    <>
      <JsonLd data={serviceJsonLd(s)} />
      <PageHeader
        title={s.title}
        intro={s.intro}
        crumbs={[
          { name: "Servicios", path: "/servicios" },
          { name: s.title, path: `/servicios/${s.slug}` },
        ]}
        visual={<ServiceIllustration icon={s.icon} />}
        actions={
          <>
            <LinkButton href="/contacto">Consultar por este servicio</LinkButton>
            <LinkButton href="/servicios" variant="ghost">Todos los servicios</LinkButton>
          </>
        }
      />
      <Section id="que-hacemos" title="Qué hacemos">
        <ul className="grid gap-6 md:grid-cols-3">
          {s.whatWeDo.map((w, i) => (
            <GlowCard key={w.title} className="svc-card rounded-2xl border border-border bg-surface/90 p-6 sm:p-7">
              <span aria-hidden="true" className="font-mono text-xs text-lime">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-semibold text-text">{w.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{w.text}</p>
            </GlowCard>
          ))}
        </ul>
      </Section>
      <Section id="ideal" title="Es para ti si…">
        <ul className="grid max-w-4xl gap-4 sm:grid-cols-3">
          {s.idealWhen.map((t) => (
            <li key={t} className="rounded-xl border border-border bg-surface/70 p-5 text-sm leading-relaxed text-muted sm:text-base">
              <span aria-hidden="true" className="mb-3 block h-1.5 w-6 rounded-full bg-lime" />
              {t}
            </li>
          ))}
        </ul>
      </Section>
      <Section id="como" title="Cómo lo abordamos">
        <ol className="relative max-w-2xl space-y-8 border-l-2 border-border pl-8">
          {s.howWeWork.map((t, i) => (
            <li key={t} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[2.6rem] top-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-lime bg-bg font-mono text-xs text-lime shadow-[0_0_16px_rgba(83,218,250,0.25)]"
              >
                {i + 1}
              </span>
              <span className="sr-only">Paso {i + 1}: </span>
              <p className="text-lg leading-relaxed text-muted">{t}</p>
            </li>
          ))}
        </ol>
      </Section>
      {related.length > 0 && (
        <Section id="relacionados" title="Servicios relacionados">
          <ul className="grid gap-5 sm:grid-cols-2">
            {related.map(
              (r) =>
                r && (
                  <GlowCard key={r.slug} className="svc-card group rounded-2xl border border-border bg-surface/90 p-6">
                    <Link
                      href={`/servicios/${r.slug}`}
                      className="text-lg font-semibold text-text after:absolute after:inset-0 after:z-10 after:content-[''] group-hover:text-lime"
                    >
                      {r.title} →
                    </Link>
                    <p className="mt-2 text-sm text-muted">{r.summary}</p>
                  </GlowCard>
                ),
            )}
          </ul>
          <p className="mt-6">
            <Link href="/servicios" className="text-sm font-medium text-lime hover:underline">
              ← Volver a todos los servicios
            </Link>
          </p>
        </Section>
      )}
      <CtaBanner title={`¿Necesitas ${s.title.toLowerCase()}?`} />
    </>
  );
}
