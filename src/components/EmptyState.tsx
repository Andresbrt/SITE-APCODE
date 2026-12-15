import { LinkButton } from "./LinkButton";

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-surface p-10 text-center">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mx-auto mt-3 max-w-lg text-muted">{text}</p>
      <div className="mt-6"><LinkButton href="/contacto" variant="ghost">Contáctanos</LinkButton></div>
    </div>
  );
}
