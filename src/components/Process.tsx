import { es } from "@/content/es";
import { Section } from "./Section";
import { ProcessTimeline } from "./brand/ProcessTimeline";

export function Process() {
  const p = es.process;
  return (
    <Section id="proceso" title={p.title} intro={p.intro}>
      <ProcessTimeline steps={p.steps} />
    </Section>
  );
}
