import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Values } from "@/components/Values";
import { Process } from "@/components/Process";
import { CtaBanner } from "@/components/CtaBanner";
import { es } from "@/content/es";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { siteConfig } from "@/config/site";

export const metadata = pageMetadata({
  title: "Nosotros",
  description: "Conoce a AP Code Solutions: una empresa de desarrollo de software enfocada en soluciones claras, mantenibles y adaptadas a cada cliente.",
  path: "/nosotros",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader title={es.about.title} crumbs={[{ name: "Nosotros", path: "/nosotros" }]} />
      <Section id="empresa" title="Quiénes somos">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="max-w-3xl space-y-4 text-lg text-muted">{es.about.paragraphs.map((t) => <p key={t}>{t}</p>)}</div>
          <Image src={siteConfig.logo} alt="Logotipo de AP Code Solutions" width={1376} height={768} className="w-full rounded-2xl border border-border" />
        </div>
        {/* PENDIENTE: historia, equipo y propósito reales, aportados por la empresa. */}
      </Section>
      <Section id="valores" title="Cómo pensamos"><Values /></Section>
      <Process />
      <CtaBanner />
    </>
  );
}
