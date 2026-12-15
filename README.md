# AP Code Solutions

Sitio corporativo con Next.js, React, TypeScript y Tailwind CSS.

## Desarrollo

Requiere Node.js 20 o superior.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre http://localhost:3000.

## Contenido

- `src/config/site.ts` contiene los datos de empresa, el logo, WhatsApp y la opción para mostrar servicios.
- El logo original está en `public/ap-code-solutions.jpeg`.
- `src/content/projects.ts` contiene el portafolio. Grupo AAA es el único proyecto publicado. Añade capturas, enlace y detalles solo cuando estén autorizados.
- Para mostrar capturas en los marcos de escritorio, tableta y móvil, guarda las imágenes en `public/` y añade al proyecto `preview: { desktop: "/grupo-aaa-desktop.png", mobile: "/grupo-aaa-mobile.png" }`. Añade `url` con la dirección oficial para activar el botón «Visitar sitio web». Sin capturas se muestra una vista ilustrativa.
- Los servicios permanecen ocultos con `showServices: false`.
- El formulario prepara una consulta en WhatsApp con nombre, correo, empresa, tipo de proyecto, presupuesto, plazo y descripción. El visitante revisa y envía el mensaje desde WhatsApp. No se almacenan datos en el sitio.

## Publicación

1. El dominio oficial está configurado en `.env.production` como `https://apcodesolutions.com.co`. Si el alojamiento define `NEXT_PUBLIC_SITE_URL`, usa el mismo valor.
2. Despliega en un alojamiento compatible con Next.js, por ejemplo Vercel o un servidor Node.
3. Ejecuta `npm run build` y `npm start` para producción local.
4. Conecta el dominio al alojamiento y verifica HTTPS.
5. Revisa `/robots.txt`, `/sitemap.xml` y el enlace de WhatsApp. Envía el sitemap a Google Search Console cuando el dominio esté activo.

Con el dominio de ejemplo se bloquea la indexación. Los valores públicos se incorporan durante la compilación, por lo que hay que volver a compilar si cambia el dominio.

## Comprobaciones

```bash
npm run lint
npm run build
```

Con el servidor en marcha, `npm run check` revisa rutas y metadatos.

## Información pendiente

El alojamiento debe confirmarse para publicar. Se ha interpretado el número 3147840925 como colombiano, con prefijo +57. El portafolio de Grupo AAA no incluye capturas ni enlace público hasta que la empresa los proporcione.
