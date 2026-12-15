import Link from "next/link";

export function LinkButton({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "ghost" }) {
  const base = "inline-block rounded-lg px-6 py-3 font-semibold transition";
  const v = variant === "primary" ? "bg-lime text-black hover:bg-lime-dark" : "border border-border hover:border-lime hover:text-lime";
  return <Link href={href} className={`${base} ${v}`}>{children}</Link>;
}
