import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { es } from "@/content/es";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contacto",
  description: "Consulta a AP Code Solutions por WhatsApp sobre tu proyecto de software.",
  path: "/contacto",
});

export default function ContactPage() {
  const { projectTypes, budgets, timelines } = es.contact;
  const directLink = "https://wa.me/" + siteConfig.whatsapp + "?text=" + encodeURIComponent("Hola, AP Code Solutions. Quiero consultar sobre un proyecto.");
  return (
    <>
      <PageHeader title={es.contact.title} intro="Cuéntanos tu idea y continúa la conversación por WhatsApp." crumbs={[{ name: "Contacto", path: "/contacto" }]} />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[2fr_1fr]">
        <ContactForm whatsapp={siteConfig.whatsapp} options={{ projectTypes, budgets, timelines }} />
        <aside className="text-muted lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-border bg-surface p-6">
            <h2 className="text-lg font-semibold text-text">WhatsApp directo</h2>
            <p className="mt-3">También puedes escribirnos al +57 314 784 0925.</p>
            <a href={directLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-lime underline">Abrir conversación</a>
          </div>
        </aside>
      </div>
    </>
  );
}
