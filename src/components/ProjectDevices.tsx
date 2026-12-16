import Image from "next/image";
import type { Project } from "@/content/types";
import "@/styles/projects.css";

function Screen({ name, src, priority }: { name: string; src?: string; priority?: boolean }) {
  return (
    <div className="device-screen">
      {src ? (
        <Image src={src} alt="" fill priority={priority} sizes="(max-width: 700px) 75vw, 550px" className="object-cover object-top" />
      ) : (
        <div className="preview-placeholder">
          <span className="preview-brand">{name}</span>
          <span className="preview-line" /><span className="preview-line short" />
          <span className="preview-shape" />
        </div>
      )}
    </div>
  );
}

export function ProjectDevices({ project, priority = false }: { project: Project; priority?: boolean }) {
  const desktop = project.preview?.desktop;
  const mobile = project.preview?.mobile;
  return (
    <div className="device-scene" aria-hidden="true">
      <div className="device device-monitor"><Screen name={project.name} src={desktop} priority={priority} /><span className="monitor-stand" /></div>
      <div className="device device-laptop"><Screen name={project.name} src={desktop} /></div>
      <div className="device device-tablet"><Screen name={project.name} src={mobile ?? desktop} /></div>
      <div className="device device-phone"><Screen name={project.name} src={mobile ?? desktop} /></div>
    </div>
  );
}
