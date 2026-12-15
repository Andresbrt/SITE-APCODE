/**
 * Datos de la empresa. Los campos marcados PENDIENTE deben completarse con
 * información real antes de publicar. No inventar datos.
 */
const PLACEHOLDER_URL = "https://example.com";

const url = (process.env.NEXT_PUBLIC_SITE_URL || PLACEHOLDER_URL).replace(/\/$/, "");

export const siteConfig = {
  name: "AP Code Solutions",
  shortDescription: "Desarrollo de software a la medida, plataformas web, automatización e integraciones.",
  locale: "es",
  // El dominio oficial se configura con NEXT_PUBLIC_SITE_URL en .env.production.
  url,
  isPlaceholderUrl: url === PLACEHOLDER_URL,
  // PENDIENTE: correo oficial (NEXT_PUBLIC_CONTACT_EMAIL).
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  // PENDIENTE: ciudad/país; si están vacíos no se publican ni van a Schema.org.
  location: { city: "", country: "" },
  // PENDIENTE: URLs completas de perfiles reales.
  social: { LinkedIn: "", GitHub: "", X: "", Instagram: "" } as Record<string, string>,
  // PENDIENTE: ruta del logotipo en /public (ej. /logo.png).
  logo: "/ap-code-solutions.jpeg",
  whatsapp: "573147840925",
  showServices: false,
};

export const mainNav = [
  { href: "/proyectos", label: "Portafolio", requires: "projects" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/blog", label: "Blog", requires: "posts" },
] as const;
