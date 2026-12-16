// Uso: npm run build && npm start (otra terminal) && npm run check
// Comprueba rutas del sitemap, enlaces internos, activos, metadatos SEO, 404 y cabeceras.
const base = (process.env.CHECK_URL ?? "http://localhost:3000").replace(/\/$/, "");
const expectedRoutes = ["/", "/nosotros/", "/contacto/", "/proyectos/", "/proyectos/grupo-aaa/"];
const routes = new Set(expectedRoutes);

let problems = 0;
const bad = (m) => { problems++; console.log("  ✗", m); };
const norm = (p) => (p === "/" || p.endsWith("/") ? p : p + "/");
const isAssetPath = (p) => /(\.\w+|\/opengraph-image)(\?.*)?$/i.test(p);
const toLocalPath = (u) => u.replace(/&amp;/g, "&").replace(/^https?:\/\/[^/]+/i, "");

const robotsRes = await fetch(`${base}/robots.txt`, { redirect: "manual" });
console.log(robotsRes.status, "/robots.txt");
if (robotsRes.status !== 200) bad(`robots.txt estado ${robotsRes.status}`);
else {
  const robotsTxt = await robotsRes.text();
  if (!/Sitemap:/i.test(robotsTxt)) bad("robots.txt sin directiva Sitemap");
}

const smRes = await fetch(`${base}/sitemap.xml`, { redirect: "manual" });
console.log(smRes.status, "/sitemap.xml");
if (smRes.status !== 200) bad(`sitemap.xml estado ${smRes.status}`);
else {
  const sm = await smRes.text();
  if (/(_pendientes|\/servicios\/|\/blog\/)/.test(sm)) bad("sitemap.xml contiene rutas pendientes o prohibidas");
  for (const m of sm.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)) routes.add(norm(m[1] || "/"));
}

const seen = new Set();
const queue = [...routes].map(norm);
const titles = new Map();
const assets = new Set();

while (queue.length) {
  const path = queue.pop();
  if (seen.has(path)) continue;
  seen.add(path);
  const res = await fetch(base + path, { redirect: "manual" });
  console.log(res.status, path);
  if (res.status !== 200) { bad(`estado ${res.status} en ${path}`); continue; }
  const html = await res.text();
  if (!/<html\b[^>]*\blang="es"/i.test(html)) bad(`falta lang="es" en ${path}`);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) bad(`h1 encontrados en ${path}: ${h1}`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  if (!title) bad(`sin title en ${path}`);
  else {
    if (!title.includes("AP Code Solutions")) bad(`title sin "AP Code Solutions" en ${path}: ${title}`);
    if (titles.has(title)) bad(`title duplicado en ${path} con ${titles.get(title)}`);
    else titles.set(title, path);
  }
  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) bad(`sin meta description en ${path}`);
  if (!/<link\s+rel="canonical"\s+href="[^"]+"/i.test(html)) bad(`sin canonical en ${path}`);
  if (/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html)) bad(`robots noindex inesperado en ${path}`);

  const ogImg = html.match(/<meta\b[^>]*property="og:image"[^>]*content="([^"]+)"/i)?.[1]
    ?? html.match(/<meta\b[^>]*content="([^"]+)"[^>]*property="og:image"/i)?.[1];
  if (!ogImg) bad(`sin og:image en ${path}`);
  else assets.add(toLocalPath(ogImg));

  const twImg = html.match(/<meta\b[^>]*name="twitter:image"[^>]*content="([^"]+)"/i)?.[1]
    ?? html.match(/<meta\b[^>]*content="([^"]+)"[^>]*name="twitter:image"/i)?.[1];
  if (!twImg) bad(`sin twitter:image en ${path}`);
  else assets.add(toLocalPath(twImg));

  for (const m of html.matchAll(/<img\b[^>]*\bsrc="(\/[^"]+)"/gi)) assets.add(toLocalPath(m[1]));
  for (const m of html.matchAll(/<link\b[^>]*\brel="icon"[^>]*>/gi)) {
    const iconHref = m[0].match(/\bhref="(\/[^"]+)"/i)?.[1];
    if (iconHref) assets.add(toLocalPath(iconHref));
  }

  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    const rawHref = m[1];
    if (/^\/(_next|icon|favicon)/.test(rawHref)) continue;
    if (isAssetPath(rawHref)) { assets.add(rawHref); continue; }
    const href = norm(rawHref);
    if (!seen.has(href)) queue.push(href);
  }
}

for (const r of expectedRoutes) {
  if (!seen.has(r)) bad(`ruta esperada no verificada: ${r}`);
}

for (const asset of assets) {
  const res = await fetch(base + asset, { redirect: "manual" });
  console.log(res.status, asset);
  if (res.status !== 200) bad(`activo ${asset} devolvió estado ${res.status}`);
}

for (const missing of ["/ruta-inexistente-404/", "/servicios/", "/blog/"]) {
  const res = await fetch(base + missing, { redirect: "manual" });
  console.log(res.status, missing);
  if (res.status !== 404) bad(`ruta inexistente ${missing} devolvió ${res.status} (esperado 404)`);
  const html = await res.text();
  if (!/<h1[\s>]/i.test(html)) bad(`404 sin <h1> en ${missing}`);
  if (!/<meta\s+name="robots"\s+content="noindex"/i.test(html)) bad(`404 sin meta robots noindex en ${missing}`);
  if (/index,\s*follow/i.test(html)) bad(`404 contiene index, follow en ${missing}`);
  if (/rel="canonical"/i.test(html)) bad(`404 contiene rel="canonical" en ${missing}`);
}

const head = await fetch(base + "/");
// Sitio estático: las cabeceras las pone el hosting (render.yaml). Solo se comprueban con CHECK_HEADERS=1.
if (process.env.CHECK_HEADERS) {
  const requiredHeaders = [
    "content-security-policy",
    "cross-origin-resource-policy",
    "x-permitted-cross-domain-policies",
    "permissions-policy",
    "x-frame-options",
    "x-content-type-options",
    "referrer-policy",
    "cross-origin-opener-policy",
    "strict-transport-security",
  ];
  for (const h of requiredHeaders) {
    if (!head.headers.get(h)) bad(`falta cabecera ${h}`);
  }
  const csp = head.headers.get("content-security-policy") ?? "";
  for (const dir of [
    "default-src 'self'",
    "frame-src 'none'",
    "media-src 'none'",
    "worker-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ]) {
    if (!csp.includes(dir)) bad(`CSP sin directiva: ${dir}`);
  }
}

console.log(problems ? `\n${problems} problema(s)` : "\nSin problemas encontrados");
process.exit(problems ? 1 : 0);
