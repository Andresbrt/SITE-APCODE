"use client";
import "@/styles/services.css";

export function GlowCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <li
      className={className}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </li>
  );
}
