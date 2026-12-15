import { es } from "@/content/es";
import { ValueIcon } from "./brand/ValueIcon";

export function Values() {
  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {es.about.values.map((v) => (
        <li key={v.title} className="group rounded-xl border border-border bg-surface p-5 transition hover:-translate-y-1 hover:border-lime/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-lime/30 bg-lime/10"><ValueIcon name={v.title} /></span>
          <h3 className="mt-4 font-semibold text-lime">{v.title}</h3>
          <p className="mt-1 text-muted">{v.text}</p>
        </li>
      ))}
    </ul>
  );
}
