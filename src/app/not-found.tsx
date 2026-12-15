import { LinkButton } from "@/components/LinkButton";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-32 text-center">
      <h1 className="text-4xl font-bold">Página no encontrada</h1>
      <p className="mt-4 text-muted">La página que buscas no existe o fue movida.</p>
      <div className="mt-8 flex justify-center gap-4"><LinkButton href="/">Volver al inicio</LinkButton><LinkButton href="/servicios" variant="ghost">Ver servicios</LinkButton></div>
    </div>
  );
}
