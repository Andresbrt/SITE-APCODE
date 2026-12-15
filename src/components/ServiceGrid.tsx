import Link from "next/link";
import type { Service } from "@/content/types";
import { GlowCard } from "@/components/services/GlowTracker";

const icons: Record<Service["icon"], string> = {
  web: "M3 5h18v14H3zM3 9h18",
  code: "m8 8-4 4 4 4m8-8 4 4-4 4m-2-10-4 12",
  bolt: "M13 3 5 14h6l-1 7 8-11h-6z",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.7l1-1",
  wrench: "M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.4 2.4-2.6-.6-.6-2.6z",
};

// Bento equilibrado en 6 columnas: fila 1 (2 tarjetas destacadas de 3 cols) + fila 2 (3 tarjetas de 2 cols).
const spans = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

export function ServiceGrid({ items }: { items: Service[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
      {items.map((s, i) => (
        <GlowCard
          key={s.slug}
          className={`svc-card group flex flex-col justify-between rounded-2xl border border-border bg-surface/90 p-6 sm:p-8 ${spans[i % spans.length]}`}
        >
          <div>
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-lime/25 bg-lime/10">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-lime" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icons[s.icon]} />
                </svg>
              </span>
              <span aria-hidden="true" className="svc-num">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-6 text-xl font-semibold tracking-tight text-text">
              <Link href={`/servicios/${s.slug}`} className="after:absolute after:inset-0 after:z-10 after:content-['']">
                {s.title}
              </Link>
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{s.summary}</p>
          </div>
          <span aria-hidden="true" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-lime transition-transform duration-200 group-hover:translate-x-1">
            Explorar servicio <span>→</span>
          </span>
        </GlowCard>
      ))}
    </ul>
  );
}
