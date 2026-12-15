import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Brand() {
  return (
    <Link href="/" aria-label="AP Code Solutions, inicio" className="inline-flex items-center gap-3 font-semibold text-text">
      <span aria-hidden="true" className="brand-symbol" />
      <span>{siteConfig.name}</span>
    </Link>
  );
}
