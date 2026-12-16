import "@/styles/brand.css";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getNav } from "@/lib/content";
import { buildWhatsAppUrl, safeExternalUrl } from "@/lib/validation";
import { Brand } from "./Brand";

export function Footer() {
  const social = Object.entries(siteConfig.social).flatMap(([k, v]) => {
    const safeUrl = safeExternalUrl(v);
    return safeUrl ? [[k, safeUrl] as const] : [];
  });
  const { city, country } = siteConfig.location;
  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.whatsapp,
    "Hola, AP Code Solutions. Quiero consultar sobre un proyecto."
  );
  return (
    <footer className="text-sm text-muted">
      <div aria-hidden="true" className="ap-accent" />
      <div className="py-12">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 sm:grid-cols-2">
        <div>
          <Brand />
          <p className="mt-2">{siteConfig.shortDescription}</p>
          <p className="mt-3"><a className="text-lime hover:underline" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp · +57 314 784 0925</a></p>
          {(city || country) && <p className="mt-2">{[city, country].filter(Boolean).join(", ")}</p>}
        </div>
        <nav aria-label="Sitio">
          <p className="font-semibold text-text">Sitio</p>
          <ul className="mt-2 space-y-1">
            <li><Link className="transition hover:text-lime focus-visible:outline-2 focus-visible:outline-lime" href="/">Inicio</Link></li>
            {getNav().map((i) => <li key={i.href}><Link className="transition hover:text-lime focus-visible:outline-2 focus-visible:outline-lime" href={i.href}>{i.label}</Link></li>)}
            <li><Link className="transition hover:text-lime focus-visible:outline-2 focus-visible:outline-lime" href="/contacto">Contacto</Link></li>
            {siteConfig.contactEmail && <li><a className="transition hover:text-lime focus-visible:outline-2 focus-visible:outline-lime" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a></li>}
            {social.map(([k, v]) => <li key={k}><a className="transition hover:text-lime focus-visible:outline-2 focus-visible:outline-lime" href={v} target="_blank" rel="noopener noreferrer">{k}</a></li>)}
          </ul>
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-6">© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {siteConfig.name}. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
