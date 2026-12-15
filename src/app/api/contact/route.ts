import { NextResponse } from "next/server";
import { es } from "@/content/es";
import { validateContact, type ContactValues } from "@/lib/validation";

export const runtime = "nodejs";

const MAX_BODY = 10_000;
const WINDOW_MS = 10 * 60_000;
const MAX_HITS = 5;

// Límite en memoria: NO se comparte entre instancias ni sobrevive a reinicios.
// Con varias instancias/serverless, usar un almacén compartido (Redis/Upstash) o el WAF del proveedor.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t > WINDOW_MS)) hits.delete(k);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}
const json = (body: object, status: number) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) return json({ message: "El formulario no está configurado." }, 503);

  if (!(req.headers.get("content-type") ?? "").includes("application/json")) return json({ message: "Tipo de contenido no admitido." }, 415);
  const declared = Number(req.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY) return json({ message: "Solicitud demasiado grande." }, 413);
  const raw = await req.text();
  if (raw.length > MAX_BODY) return json({ message: "Solicitud demasiado grande." }, 413);

  let data: unknown;
  try { data = JSON.parse(raw); } catch { return json({ message: "Solicitud inválida." }, 400); }
  if (!data || typeof data !== "object" || Array.isArray(data)) return json({ message: "Solicitud inválida." }, 400);
  const d = data as Record<string, unknown>;

  // Honeypot: responde "éxito" sin hacer nada para no orientar a los bots.
  if (typeof d.website === "string" && d.website) return json({ ok: true }, 200);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return json({ message: "Demasiados intentos. Inténtalo más tarde." }, 429);

  const s = (k: string) => (typeof d[k] === "string" ? (d[k] as string) : "");
  const v: ContactValues = { name: s("name"), email: s("email"), company: s("company"), projectType: s("projectType"), budget: s("budget"), timeline: s("timeline"), message: s("message") };
  const errors = validateContact(v, es.contact);
  if (Object.keys(errors).length) return json({ message: "Revisa los campos marcados.", errors }, 400);

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(process.env.CONTACT_WEBHOOK_SECRET && { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_SECRET}` }) },
      body: JSON.stringify({ ...v, receivedAt: new Date().toISOString() }),
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`webhook respondió ${res.status}`);
    return json({ ok: true }, 200);
  } catch (e) {
    // Solo el tipo de fallo: nunca datos personales, URL ni credenciales.
    console.error("contact webhook failed:", e instanceof Error ? e.name : "unknown");
    return json({ message: "No pudimos enviar tu mensaje. Inténtalo de nuevo más tarde." }, 502);
  }
}
