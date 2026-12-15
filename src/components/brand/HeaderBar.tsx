"use client";
import { useEffect, useState } from "react";
import "@/styles/brand.css";

export function HeaderBar({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className="sticky top-0 z-40">
      <div aria-hidden="true" className={`absolute inset-0 -z-10 border-b transition-colors ${scrolled ? "border-border bg-bg/80 backdrop-blur-md" : "border-transparent bg-bg"}`} />
      {children}
    </header>
  );
}
