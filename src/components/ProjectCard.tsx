import Link from "next/link";
import type { Project } from "@/content/types";
import { safeExternalUrl } from "@/lib/validation";
import { ProjectDevices } from "./ProjectDevices";
import "@/styles/projects.css";

export function ProjectCard({ p, featured = false, as: H = "h3", priority = false }: { p: Project; featured?: boolean; as?: "h2" | "h3"; priority?: boolean }) {
  const externalUrl = p.url ? safeExternalUrl(p.url) : null;
  return (
    <li className={"project-card " + (featured ? "project-featured" : "")}>
      <div className="project-card-copy">
        <p className="project-kicker">Proyecto web</p>
        <H><Link href={"/proyectos/" + p.slug} className="project-title-link">{p.name}</Link></H>
        <p className="project-summary">{p.summary}</p>
        <span className="project-detail-label" aria-hidden="true">Ver proyecto →</span>
        {externalUrl && (
          <a href={externalUrl} target="_blank" rel="noopener noreferrer" className="project-external-link">
            Visitar sitio web<span className="sr-only"> de {p.name} (se abre en una nueva pestaña)</span> <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
      <div className="project-cover">
        <ProjectDevices project={p} priority={priority} />
        <p className="project-preview-caption">{p.preview ? "Vista del proyecto" : "Vista ilustrativa"}</p>
      </div>
    </li>
  );
}
