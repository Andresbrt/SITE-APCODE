import { PageHeader } from "@/components/PageHeader";
import { ServiceGrid } from "@/components/ServiceGrid";
import { CtaBanner } from "@/components/CtaBanner";
import { getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";

export const metadata = pageMetadata({
  title: "Servicios de desarrollo de software",
  description: "Desarrollo web, software a la medida, automatización de procesos, integraciones y APIs, y mantenimiento de productos digitales.",
  path: "/servicios",
});

export default function ServicesPage() {
  if (!siteConfig.showServices) notFound();
  return (
    <>
      <PageHeader title="Servicios" intro="Elige el servicio que mejor se ajuste a tu necesidad. Si no estás seguro, cuéntanos tu caso y te orientamos." crumbs={[{ name: "Servicios", path: "/servicios" }]} />
      <div className="mx-auto max-w-6xl px-6 py-16"><ServiceGrid items={getServices()} /></div>
      <CtaBanner />
    </>
  );
}
