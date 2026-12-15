import { Breadcrumbs } from "./Breadcrumbs";

type PageHeaderProps = {
  title: string;
  intro?: string;
  crumbs: { name: string; path: string }[];
  visual?: React.ReactNode;
  actions?: React.ReactNode;
};

export function PageHeader({ title, intro, crumbs, visual, actions }: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden border-b border-border">
      <div className="bg-glow absolute inset-0" aria-hidden="true" />
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div
        className={`relative mx-auto max-w-6xl px-6 py-16 sm:py-24 ${
          visual ? "grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]" : ""
        }`}
      >
        <div>
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
          {actions && <div className="mt-8 flex flex-wrap gap-4">{actions}</div>}
        </div>
        {visual && (
          <div className="flex justify-center lg:justify-end">
            <div className="flex items-center justify-center rounded-2xl border border-border bg-surface/80 p-6 shadow-2xl shadow-lime/10 backdrop-blur">
              {visual}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
