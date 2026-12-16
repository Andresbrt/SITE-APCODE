import { LinkButton } from "@/components/LinkButton";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-t"
      className="relative overflow-hidden border-b border-border"
    >
      <div className="bg-glow absolute inset-0" aria-hidden="true" />
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center sm:py-32">
        <span className="inline-flex items-center rounded-full border border-border bg-surface/80 px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-lime">
          Error 404
        </span>
        <h1 id="not-found-t" className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Página no encontrada
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
          La ruta que buscas no existe, cambió de dirección o no está disponible en este momento.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <LinkButton href="/">Volver al inicio</LinkButton>
          <LinkButton href="/proyectos" variant="ghost">
            Ver proyectos
          </LinkButton>
          <LinkButton href="/contacto" variant="ghost">
            Solicitar cotización
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
