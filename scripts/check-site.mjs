// Uso: npm run build && npm start (otra terminal) && npm run check
// Comprueba rutas del sitemap, enlaces internos, h1 único, title/description/canonical y cabeceras.
const base = process.env.CHECK_URL ?? "http://localhost:3000";
const routes = new Set(["/", "/nosotros", "/contacto", "/proyectos", "/proyectos/grupo-aaa"]);
const sm = await (await fetch(`${base}/sitemap.xml`)).text();
for (const m of sm.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)) routes.add(m[1] || "/");

let problems = 0;
const bad = (m) => { problems++; console.log("  ✗", m); };
const seen = new Set();
const norm = (p) => (p === "/" || p.endsWith("/") ? p : p + "/");
const queue = [...routes].map(norm);
const titles = new Map();
while (queue.length) {
  const path = queue.pop();
  if (seen.has(path)) continue;
  seen.add(path);
  const res = await fetch(base + path, { redirect: "manual" });
  console.log(res.status, path);
  if (res.status !== 200) { bad(`estado ${res.status}`); continue; }
  const html = await res.text();
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) bad(`h1 encontrados: ${h1}`);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!title) bad("sin title"); else if (titles.has(title)) bad(`title duplicado con ${titles.get(title)}`); else titles.set(title, path);
  if (!/<meta name="description" content="[^"]+"/.test(html)) bad("sin meta description");
  if (!/<link rel="canonical"/.test(html)) bad("sin canonical");
  for (const m of html.matchAll(/href="(\/[^"#?]*)(?:[#?][^"]*)?"/g)) {
    const href = norm(m[1]);
    if (/^\/(_next|icon|favicon)/.test(href) || /\.\w+$/.test(href)) continue;
    if (!seen.has(href)) queue.push(href);
  }
}
const head = await fetch(base + "/");
// Sitio estático: las cabeceras las pone el hosting (render.yaml). Solo se comprueban con CHECK_HEADERS=1.
if (process.env.CHECK_HEADERS) for (const h of ["content-security-policy", "x-content-type-options", "x-frame-options", "referrer-policy"])
  if (!head.headers.get(h)) bad(`falta cabecera ${h}`);
console.log(problems ? `\n${problems} problema(s)` : "\nSin problemas encontrados");
process.exit(problems ? 1 : 0);
