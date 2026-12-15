"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NavLink } from "./brand/NavLink";
import "@/styles/brand.css";

export function MobileNav({ items }: { items: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen((o) => { if (o) btn.current?.focus(); return false; }); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  return (
    <div className="md:hidden">
      <button ref={btn} type="button" aria-expanded={open} aria-controls="menu-movil" onClick={() => setOpen(!open)} className="relative z-50 rounded-lg border border-border px-4 py-2 text-sm transition hover:border-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime">
        {open ? "Cerrar" : "Menú"}
      </button>
      {open && (
        <ul id="menu-movil" className="ap-menu fixed inset-0 z-40 flex flex-col justify-center gap-2 overflow-y-auto bg-bg px-8 pt-20">
          {items.map((i) => (
            <li key={i.href}><NavLink href={i.href} label={i.label} onClick={() => setOpen(false)} className="inline-block py-3 text-3xl font-bold" /></li>
          ))}
        </ul>
      )}
    </div>
  );
}
