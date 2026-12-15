"use client";

import { useState } from "react";
import "@/styles/hero.css";

const stages = [
  {
    key: "entender",
    val: '"tu necesidad"',
    label: "Entender",
    note: "Escuchamos tu contexto, objetivos y restricciones antes de escribir código.",
  },
  {
    key: "construir",
    val: '"por entregas"',
    label: "Construir",
    note: "Avances revisables en ciclos cortos para validar cada decisión a tiempo.",
  },
  {
    key: "publicar",
    val: '"y acompañar"',
    label: "Publicar",
    note: "Pruebas, despliegue cuidado y acompañamiento en la puesta en marcha.",
  },
  {
    key: "evolucionar",
    val: "true",
    label: "Evolucionar",
    note: "Soporte continuo y nuevas capacidades conforme crece tu operación.",
  },
];

export function HeroTerminal() {
  const [active, setActive] = useState(0);
  const current = stages[active];

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="overflow-hidden rounded-2xl border border-border bg-surface/90 shadow-2xl shadow-lime/10 backdrop-blur">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-border" />
            <span className="h-3 w-3 rounded-full bg-border" />
            <span className="h-3 w-3 rounded-full bg-lime/80" />
            <span className="ml-2 font-mono text-xs text-muted">proyecto.ts</span>
          </div>
          <span className="rounded-full border border-lime/25 bg-lime/10 px-2.5 py-0.5 font-mono text-[11px] text-lime">
            0{active + 1} · {current.label}
          </span>
        </div>

        <pre className="overflow-x-auto p-5 font-mono text-sm leading-7 text-muted">
          <code>
            <span className="text-lime">const</span> <span className="text-text">proyecto</span> = {"{"}
            {stages.map((s, i) => {
              const isSelected = i === active;
              return (
                <span
                  key={s.key}
                  className={`hero-line block rounded px-2 -mx-2 pl-6 transition-colors ${
                    isSelected ? "bg-lime/10 text-text" : "text-muted"
                  }`}
                  style={{ animationDelay: `${100 + i * 110}ms` }}
                >
                  <span className={isSelected ? "text-text font-medium" : "text-text/80"}>{s.key}</span>:{" "}
                  <span className="text-lime">{s.val}</span>,
                </span>
              );
            })}
            {"};"} <span className="hero-cursor" aria-hidden="true" />
          </code>
        </pre>

        <div className="border-t border-border/80 bg-bg/60 px-5 py-3.5 text-xs leading-relaxed text-muted">
          <span className="mr-2 font-mono text-lime">{"//"}</span>
          {current.note}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2" role="group" aria-label="Etapas del proceso">
        {stages.map((s, i) => {
          const isSelected = i === active;
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={isSelected}
              className={`rounded-xl border px-3.5 py-3 text-left text-sm transition ${
                isSelected
                  ? "border-lime/60 bg-lime/10 text-text shadow-lg shadow-lime/10"
                  : "border-border bg-surface/80 text-muted hover:border-lime/35 hover:text-text"
              }`}
            >
              <span className="mr-2 font-mono text-xs text-lime">0{i + 1}</span>
              <span className="font-medium">{s.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
