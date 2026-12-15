import type { Project } from "@/content/types";
import { Section } from "./Section";

export function CaseStory({ project }: { project: Project }) {
  const steps = [
    { title: "La necesidad", text: project.challenge },
    { title: "Nuestra solución", text: project.solution },
    { title: "Qué permite hacer", text: project.result },
  ].filter((step) => Boolean(step.text));

  if (!steps.length) return null;

  return (
    <Section id="historia" title="Del reto a la solución">
      <ol className="grid gap-5 lg:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <span className="font-mono text-sm font-semibold text-lime">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-4 text-xl font-semibold text-text">{step.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
