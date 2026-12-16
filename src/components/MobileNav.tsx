"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NavLink } from "./brand/NavLink";
import "@/styles/brand.css";

export function MobileNav({ items }: { items: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const path = usePathname();

  useEffect(() => {
    wasOpen.current = false;
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      closeBtn.current?.focus();
    } else if (wasOpen.current) {
      wasOpen.current = false;
      btn.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls="menu-movil"
        aria-hidden={open || undefined}
        tabIndex={open ? -1 : undefined}
        onClick={() => setOpen(true)}
        className={`relative z-50 rounded-lg border border-border px-4 py-2 text-sm transition hover:border-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${open ? "invisible" : ""}`}
      >
        Menú
      </button>
      {open && (
        <div
          id="menu-movil"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          className="ap-menu fixed inset-0 z-40 flex flex-col justify-center overflow-y-auto bg-bg px-8 pt-20"
        >
          <button
            ref={closeBtn}
            type="button"
            onClick={() => setOpen(false)}
            className="fixed right-6 top-4 z-50 rounded-lg border border-border px-4 py-2 text-sm transition hover:border-lime focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            Cerrar
          </button>
          <ul className="flex flex-col gap-2">
            {items.map((i) => (
              <li key={i.href}><NavLink href={i.href} label={i.label} onClick={() => setOpen(false)} className="inline-block py-3 text-3xl font-bold" /></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
