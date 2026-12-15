import "@/styles/brand.css";
import { LinkButton } from "./LinkButton";

export function CtaBanner({ title = "¿Tienes un proyecto en mente?", text = "Cuéntanos qué necesitas y conversemos sobre cómo abordarlo." }: { title?: string; text?: string }) {
  return (
    <section aria-labelledby="cta-t" className="mx-auto max-w-6xl px-6 py-16">
      <div className="relative overflow-hidden rounded-2xl border border-lime/30 bg-gradient-to-br from-surface to-bg p-8 sm:p-14">
        <div aria-hidden="true" className="ap-mesh pointer-events-none absolute -inset-10" />
        <div className="relative">
          <h2 id="cta-t" className="text-2xl font-bold sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-xl text-muted">{text}</p>
          <div className="mt-6"><LinkButton href="/contacto">Solicitar cotización</LinkButton></div>
        </div>
      </div>
    </section>
  );
}
