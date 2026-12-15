export type Service = {
  slug: string;
  /** Solo se publican servicios con confirmed: true. */
  confirmed: boolean;
  title: string;
  icon: "web" | "code" | "bolt" | "link" | "wrench";
  summary: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  whatWeDo: { title: string; text: string }[];
  idealWhen: string[];
  howWeWork: string[];
  related: string[];
};

export type Project = {
  slug: string;
  /** Solo true si el cliente autorizó mostrar el proyecto. */
  published: boolean;
  name: string;
  summary: string;
  challenge: string;
  solution: string;
  technologies?: string[];
  /** Únicamente resultados que la empresa pueda respaldar. */
  result?: string;
  images?: { src: string; alt: string; width: number; height: number }[];
  /** Capturas del sitio para los marcos de dispositivos, guardadas en public/. */
  preview?: { desktop: string; mobile?: string };
  url?: string;
};

export type Post = {
  slug: string;
  published: boolean;
  title: string;
  description: string;
  date: string; // ISO 8601
  /** Contenido como párrafos; reemplazable por MDX/CMS. */
  body: string[];
};
