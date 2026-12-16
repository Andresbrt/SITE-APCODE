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
    summary: "Una vitrina digital para presentar proyectos inmobiliarios y facilitar el contacto con interesados.",
    challenge: "Grupo AAA necesitaba presentar sus proyectos inmobiliarios en un lugar donde los interesados pudieran conocer las opciones, consultar información de la empresa y encontrar cómo comunicarse con el equipo.",
    solution: "Desarrollamos un sitio web que reúne el portafolio de proyectos, la información corporativa y los canales de contacto. Organizamos el contenido para que cada visitante pueda explorar un proyecto y continuar la consulta desde su dispositivo.",
    result: "Los visitantes pueden explorar los proyectos disponibles, conocer a Grupo AAA y acceder a sus opciones de contacto desde el sitio.",
    url: "https://grupoaaa.com.co",
    preview: {
      desktop: "/grupo-aaa-desktop.jpg",
      mobile: "/grupo-aaa-mobile.jpg",
    },
  },
];
