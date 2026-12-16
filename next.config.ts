import type { NextConfig } from "next";

// Sitio 100% estático: `npm run build` genera la carpeta `out/` (Render Static Site).
// Con `output: "export"` Next.js ignora `headers()`, por eso las cabeceras de
// seguridad (CSP, HSTS, etc.) se definen en `render.yaml`.
const nextConfig: NextConfig = {
  output: "export",
  // Evita que una compilación sobrescriba los archivos del servidor de desarrollo.
  distDir: process.env.NODE_ENV === "production" ? ".next" : ".next-dev",
  images: { unoptimized: true }, // no hay servidor de optimización en hosting estático
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true, // genera /ruta/index.html: funciona en cualquier hosting estático sin reglas de reescritura
};

export default nextConfig;
