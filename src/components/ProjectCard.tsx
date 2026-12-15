import Link from "next/link";
import type { Project } from "@/content/types";
import { ProjectDevices } from "./ProjectDevices";
import "@/styles/projects.css";

export function ProjectCard({ p, featured = false }: { p: Project; featured?: boolean }) {
  return (
    <li className={"project-card " + (featured ? "project-featured" : "")}>
      <div className="project-card-copy">
        <p className="project-kicker">Proyecto web</p>
        <h3><Link href={"/proyectos/" + p.slug} className="project-title-link">{p.name}</Link></h3>
        <p className="project-summary">{p.summary}</p>
        <span className="project-detail-label" aria-hidden="true">Ver caso de éxito →</span>
        {p.url && (
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="project-external-link">Visitar sitio web ↗</a>
        )}
      </div>
      <div className="project-cover">
        <ProjectDevices project={p} />
        <p className="project-preview-caption">{p.preview ? "Vista del proyecto" : "Vista ilustrativa"}</p>
      </div>
    </li>
  );
}
