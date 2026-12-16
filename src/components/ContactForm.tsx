"use client";

import { useState } from "react";
import {
  buildWhatsAppUrl,
  sanitizeMessage,
  sanitizeSingleLine,
  validateContact,
  type ContactErrors,
  type ContactOptions,
  type ContactValues,
} from "@/lib/validation";
import "@/styles/contact.css";

const field = "contact-field mt-2 w-full rounded-lg border border-border bg-surface px-4 py-3 text-text";

export function ContactForm({ whatsapp, options }: { whatsapp: string; options: ContactOptions }) {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [link, setLink] = useState("");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const single = (key: string) => sanitizeSingleLine(String(data.get(key) ?? ""));
    const values: ContactValues = {
      name: single("name"),
      email: single("email"),
      company: single("company"),
      projectType: single("projectType"),
      budget: single("budget"),
      timeline: single("timeline"),
      message: sanitizeMessage(String(data.get("message") ?? "")),
    };
    const nextErrors = validateContact(values, options);
    setErrors(nextErrors);
    setLink("");
    if (Object.keys(nextErrors).length) return;
    const message = [
      "Hola, AP Code Solutions. Quiero solicitar una cotización para un proyecto.",
      "",
      "Nombre: " + values.name,
      "Correo: " + values.email,
      "Empresa: " + (values.company || "Sin especificar"),
      "Tipo de proyecto: " + values.projectType,
      "Presupuesto: " + (values.budget || "Sin especificar"),
      "Plazo: " + (values.timeline || "Sin especificar"),
      "",
      "Descripción: " + values.message,
    ].join("\n");
    const url = buildWhatsAppUrl(whatsapp, message);
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const error = (key: keyof ContactValues) => errors[key] && (
    <p id={key + "-err"} className="mt-1 text-sm text-red-400">{errors[key]}</p>
  );
  const aria = (key: keyof ContactValues) => ({
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? key + "-err" : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-2xl space-y-6">
      <p className="text-muted">Completa los datos para preparar tu consulta. Podrás revisarla y enviarla desde WhatsApp.</p>
      {Object.keys(errors).length > 0 && <p role="alert" className="text-red-400">Revisa los campos marcados.</p>}
      <div><label htmlFor="name" className="font-medium">Nombre</label>
        <input id="name" name="name" autoComplete="name" required maxLength={100} className={field} {...aria("name")} />{error("name")}</div>
      <div><label htmlFor="email" className="font-medium">Correo electrónico</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className={field} {...aria("email")} />{error("email")}</div>
      <div><label htmlFor="company" className="font-medium">Empresa (opcional)</label>
        <input id="company" name="company" autoComplete="organization" maxLength={120} className={field} {...aria("company")} />{error("company")}</div>
      <div><label htmlFor="projectType" className="font-medium">Tipo de proyecto</label>
        <select id="projectType" name="projectType" required defaultValue="" className={field} {...aria("projectType")}>
          <option value="" disabled>Selecciona una opción</option>
          {options.projectTypes.map((item) => <option key={item}>{item}</option>)}
        </select>{error("projectType")}</div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div><label htmlFor="budget" className="font-medium">Presupuesto (opcional)</label>
          <select id="budget" name="budget" defaultValue="" className={field} {...aria("budget")}>
            <option value="">Sin especificar</option>{options.budgets.map((item) => <option key={item}>{item}</option>)}
          </select>{error("budget")}</div>
        <div><label htmlFor="timeline" className="font-medium">Plazo (opcional)</label>
          <select id="timeline" name="timeline" defaultValue="" className={field} {...aria("timeline")}>
            <option value="">Sin especificar</option>{options.timelines.map((item) => <option key={item}>{item}</option>)}
          </select>{error("timeline")}</div>
      </div>
      <div><label htmlFor="message" className="font-medium">Descripción del proyecto</label>
        <textarea id="message" name="message" rows={6} maxLength={2000} required className={field} {...aria("message")} />{error("message")}</div>
      <button type="submit" className="rounded-lg bg-lime px-6 py-3 font-semibold text-black hover:bg-lime-dark">Abrir WhatsApp</button>
      {link && <p role="status" className="text-sm text-muted">Si WhatsApp no se abrió, <a href={link} target="_blank" rel="noopener noreferrer" className="text-lime underline">abre tu consulta aquí</a>.</p>}
    </form>
  );
}
