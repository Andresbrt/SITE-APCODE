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

El alojamiento debe confirmarse para publicar. WhatsApp está configurado con el prefijo colombiano +57.

## Lista de publicación

1. Instalar con `npm ci` y revisar `npm audit`.
2. Ejecutar `npm run lint` y `npm run build`.
3. Conectar el repositorio a un alojamiento compatible con Next.js y configurar `NEXT_PUBLIC_SITE_URL=https://apcodesolutions.com.co`.
4. Conectar el dominio siguiendo los registros DNS que indique el alojamiento. Revisar HTTPS y la redirección entre la versión con y sin `www`.
5. Revisar inicio, portafolio, caso de éxito y contacto desde móvil y escritorio. Confirmar que WhatsApp prepara el mensaje correcto.
6. Abrir `/robots.txt` y `/sitemap.xml` en el dominio final. Verificar la propiedad en Google Search Console y enviar el sitemap.
7. Medir rendimiento y accesibilidad en el sitio publicado. Añadir analítica solo cuando se definan los datos que se quieren medir y su tratamiento.

La historia de Grupo AAA se edita en `src/content/projects.ts`. Confirma con el cliente la descripción de la necesidad antes de atribuirle un problema específico. Agrega resultados cuantitativos o testimonios solo cuando estén respaldados y autorizados.
