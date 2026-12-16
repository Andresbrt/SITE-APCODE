# AP Code Solutions

Sitio corporativo estático con Next.js 15 (App Router), React 19, TypeScript y Tailwind CSS 4.

## Desarrollo

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint       # comprobación de tipos
npm run build      # exporta el sitio estático a out/
npm start          # vista previa de out/ (usa "serve")
npm run check      # con la vista previa en marcha: rutas, enlaces, h1, title/description/canonical
                   # (CHECK_URL=http://localhost:3000 para otro puerto)
```

## Estructura

- `src/config/site.ts`: datos de empresa, logotipo, WhatsApp, dominio y navegación.
- `src/content/`: contenido tipado (`projects.ts`, `services.ts`, `posts.ts`, `es.ts`, `types.ts`). Sin lógica.
- `src/lib/content.ts`: único punto de lectura del contenido (cambiarlo por un CMS en el futuro no afecta a las páginas).
- `src/components/`: componentes reutilizables. `src/app/`: rutas.
- `src/app/_pendientes/`: rutas listas pero **desactivadas** (servicios y blog).

## Rutas activas

`/`, `/nosotros`, `/contacto`, `/proyectos`, `/proyectos/[slug]`, 404, `sitemap.xml`, `robots.txt` e imagen Open Graph.

## Contacto

El formulario valida en el navegador y abre WhatsApp con el mensaje preparado; el visitante lo revisa y lo envía. El sitio no guarda ni envía datos. El número está en `src/config/site.ts` (`whatsapp`, con prefijo de país).

## Cómo ampliar

- **Proyecto:** añade un objeto en `src/content/projects.ts` con `published: true` (solo con autorización del cliente). Las capturas van en `public/` y se enlazan con `preview`.
- **Activar servicios:** mueve `src/app/_pendientes/servicios` a `src/app/servicios`, pon `showServices: true` en `site.ts`, añade el enlace en `mainNav` y las URLs en `src/app/sitemap.ts`. Edita los textos en `src/content/services.ts`.
- **Activar blog:** mueve `src/app/_pendientes/blog` a `src/app/blog`, añade artículos en `posts.ts`, un enlace en `mainNav` y las URLs en el sitemap.
- **Otro idioma o CMS:** el contenido está separado; ver `src/content/es.ts` y `src/lib/content.ts`.
- **Guardar solicitudes o enviarlas a un CRM:** requiere un servidor. Habría que dejar el modo estático (quitar `output: "export"`) y crear una ruta `app/api/...` con validación en servidor, anti-spam y límite de peticiones.

## Publicación en Render (Static Site)

El sitio se exporta como HTML (`output: "export"` en `next.config.ts`). Por eso no puede haber rutas de servidor (`app/api`) ni optimización de imágenes de Next (`images.unoptimized`).

1. Sube el repositorio a GitHub.
2. En Render crea un *Blueprint* (usa `render.yaml`) o un *Static Site* manual con comando de compilación `npm ci && npm run build` y carpeta de publicación `out`.
3. Variable `NEXT_PUBLIC_SITE_URL=https://apcodesolutions.com.co` (en `render.yaml` y `.env.production`). Se incorpora al compilar: si cambia el dominio, hay que volver a compilar.
4. Las cabeceras de seguridad (CSP, HSTS, etc.) se definen en `render.yaml`; en exportación estática `next.config.ts` no puede aplicarlas.
5. Conecta el dominio propio en Render con los registros DNS que indique (TLS automático) y revisa la redirección entre `www` y el dominio sin `www`.
6. Comprueba que una ruta inexistente muestra la página 404. Si no, añade una regla en el panel de Render.
7. Abre `/robots.txt` y `/sitemap.xml`, verifica la propiedad en Google Search Console y envía el sitemap.
8. Mide el sitio publicado con Lighthouse.

Con el dominio de ejemplo (`example.com`) se bloquea la indexación.

## Seguridad y privacidad

- No hay servidor, base de datos ni secretos en el proyecto. Las variables `NEXT_PUBLIC_*` son públicas.
- El número de WhatsApp es público en el sitio. Confirma que es el oficial.
- No se usa analítica ni cookies. Si se añaden, documenta qué datos se recopilan.
- Ejecuta `npm audit` antes de cada publicación. `package.json` fija `overrides.postcss` para corregir una vulnerabilidad en una dependencia interna de Next.

## Información pendiente

Correo oficial, redes sociales, ciudad y país (si se desean publicar), historia y equipo para "Nosotros", textos legales y política de privacidad, y nuevos proyectos con capturas autorizadas.
</Content>
