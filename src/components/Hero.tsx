import "@/styles/hero.css";
import { es } from "@/content/es";
import { LinkButton } from "./LinkButton";
import { HeroTerminal } from "./home/HeroTerminal";

export function Hero() {
  const h = es.hero;
  const words = h.title.trim().split(" ");
  const last = words.pop();
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-t">
      <div className="bg-glow absolute inset-0" aria-hidden="true" />
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div className="hero-blob -right-24 top-10 h-72 w-72 bg-lime/15" aria-hidden="true" />
      <div className="hero-blob -left-24 bottom-0 h-72 w-72 bg-blue-600/15 [animation-delay:-7s]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 sm:py-32 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/10 px-3.5 py-1.5 font-mono text-xs uppercase tracking-widest text-lime">
            <span className="h-2 w-2 rounded-full bg-lime" aria-hidden="true" />
            {h.eyebrow}
          </p>
          <h1 id="hero-t" className="animate-fade-up mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight [animation-delay:100ms] sm:text-6xl">
            {words.join(" ")} <span className="text-lime">{last}</span>
          </h1>
          <p className="animate-fade-up mt-6 max-w-2xl text-lg text-muted [animation-delay:200ms]">{h.text}</p>
          <div className="animate-fade-up mt-10 flex flex-wrap gap-4 [animation-delay:300ms]">
            <LinkButton href="/contacto">Cuéntanos tu proyecto</LinkButton>
            <LinkButton href="/proyectos" variant="ghost">Ver proyectos</LinkButton>
          </div>
        </div>
        <div className="animate-fade-up [animation-delay:400ms]">
          <HeroTerminal />
        </div>
      </div>
    </section>
  );
}
