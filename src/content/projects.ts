import type { Project } from "./types";

/**
 * Proyectos reales autorizados por el cliente.
 * Añade preview con las capturas del sitio cuando estén disponibles.
 */
export const projects: Project[] = [
  {
    slug: "grupo-aaa",
    published: true,
    name: "Grupo AAA",
    summary: "Sitio web inmobiliario con portafolio de proyectos y canales de contacto.",
    challenge: "",
    solution: "El sitio reúne los proyectos inmobiliarios de Grupo AAA, información corporativa y opciones de contacto para los interesados.",
    url: "https://grupoaaa.com.co",
    preview: {
      desktop: "/grupo-aaa-desktop.png",
      mobile: "/grupo-aaa-mobile.png",
    },
  },
];
