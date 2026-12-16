"use client";
import { useEffect, useRef, useState } from "react";
import "@/styles/brand.css";

export function ProcessTimeline({ steps }: { steps: { title: string; text: string }[] }) {
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const [lit, setLit] = useState(1);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.i) + 1;
            setLit((l) => Math.max(l, idx));
          }
        });
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    refs.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <ol className="grid gap-0 md:grid-cols-5 md:gap-5">
      {steps.map((s, i) => {
        const isLit = i < lit || i <= active;
        const isCurrent = i === active;
        return (
          <li
            key={s.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-i={i}
            data-lit={isLit}
            onMouseEnter={() => setActive(i)}
            className="ap-step relative pb-8 pl-10 md:pb-0 md:pl-0 md:pt-10"
          >
            <span
              aria-hidden="true"
              className="ap-rail absolute left-[11px] top-6 h-full w-0.5 bg-border md:left-6 md:top-[11px] md:h-0.5 md:w-full"
              style={i === steps.length - 1 ? { display: "none" } : undefined}
            />
            <span
              aria-hidden="true"
              className={`ap-node absolute left-0 top-1 h-6 w-6 rounded-full border-2 bg-bg transition md:top-0 ${
                isCurrent ? "scale-110 border-lime shadow-[0_0_16px_rgba(83,218,250,0.45)]" : "border-border"
              }`}
            />
            <div
              className={`rounded-xl border p-4 transition focus-within:ring-2 focus-within:ring-lime focus-within:outline-2 focus-within:outline-transparent ${
                isCurrent ? "border-lime/45 bg-surface shadow-lg shadow-lime/5" : "border-transparent bg-surface/40 hover:border-border"
              }`}
            >
              <span className="font-mono text-xs text-lime">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-1 font-semibold text-text">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-current={isCurrent ? "step" : undefined}
                  className="cursor-pointer text-left after:absolute after:inset-0 focus:outline-none"
                >
                  {s.title}
                </button>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
