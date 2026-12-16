import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { es } from "@/content/es";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/validation";

export const metadata = pageMetadata({
  title: "Contacto y cotizaciones",
  description: "Solicita una cotización de desarrollo de software a AP Code Solutions por WhatsApp.",
  path: "/contacto",
});

export default function ContactPage() {
  const { projectTypes, budgets, timelines } = es.contact;
  const directLink = buildWhatsAppUrl(
    siteConfig.whatsapp,
    "Hola, AP Code Solutions. Quiero solicitar una cotización para un proyecto."
  );
  return (
    <>
      <PageHeader title={es.contact.title} intro="Comparte los detalles de tu idea para solicitar una cotización por WhatsApp." crumbs={[{ name: "Contacto", path: "/contacto" }]} />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[2fr_1fr]">
        <ContactForm whatsapp={siteConfig.whatsapp} options={{ projectTypes, budgets, timelines }} />
        <aside className="text-muted lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-border bg-surface p-6">
            <h2 className="text-lg font-semibold text-text">WhatsApp directo</h2>
            <p className="mt-3">También puedes escribirnos al +57 314 784 0925.</p>
            <a href={directLink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-lime underline">Abrir conversación</a>
          </div>
          <div className="mt-6 rounded-xl border border-border bg-surface p-6">
            <h2 className="text-lg font-semibold text-text">¿Qué puedes incluir?</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>El problema que quieres resolver.</li>
              <li>Quién usará la solución.</li>
              <li>Las funciones que necesitas.</li>
              <li>Tu plazo y presupuesto, si ya los conoces.</li>
            </ul>
          </div>
        </aside>
      </div>
    </>
  );
}
