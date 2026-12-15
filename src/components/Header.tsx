import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getNav } from "@/lib/content";
import { MobileNav } from "./MobileNav";
import { HeaderBar } from "./brand/HeaderBar";
import { NavLink } from "./brand/NavLink";
import { Brand } from "./Brand";

export function Header() {
  const items = [...getNav(), { href: "/contacto", label: "Contacto" }];
  return (
    <HeaderBar>
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Brand />
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm">
            {items.slice(0, -1).map((i) => <li key={i.href}><NavLink href={i.href} label={i.label} /></li>)}
            <li><Link href="/contacto" className="rounded-lg bg-lime px-4 py-2 font-semibold text-black transition hover:bg-lime-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime">Contacto</Link></li>
          </ul>
        </nav>
        <nav aria-label="Principal móvil" className="md:hidden"><MobileNav items={items} /></nav>
      </div>
    </HeaderBar>
  );
}
