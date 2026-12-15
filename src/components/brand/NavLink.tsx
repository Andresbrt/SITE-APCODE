"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, label, onClick, className = "" }: { href: string; label: string; onClick?: () => void; className?: string }) {
  const path = usePathname();
  const active = path === href || path.startsWith(href + "/");
  return (
    <Link href={href} onClick={onClick} aria-current={active ? "page" : undefined}
      className={`${className} ${active ? "text-text" : "text-muted"} relative hover:text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded after:bg-lime after:transition-transform ${active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"}`}>
      {label}
    </Link>
  );
}
