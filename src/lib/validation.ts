export type ContactValues = {
  name: string; email: string; company: string; projectType: string;
  budget: string; timeline: string; message: string;
};
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;
export type ContactOptions = { projectTypes: string[]; budgets: string[]; timelines: string[] };

/** Se usa en navegador y en servidor (misma regla en ambos). */
export function validateContact(v: ContactValues, o: ContactOptions): ContactErrors {
  const e: ContactErrors = {};
  const name = v.name.trim();
  if (name.length < 2) e.name = "Escribe tu nombre (mínimo 2 caracteres).";
  else if (name.length > 100) e.name = "El nombre es demasiado largo (máx. 100).";
  const email = v.email.trim();
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Escribe un correo válido.";
  if (v.company.trim().length > 120) e.company = "El nombre de la empresa es demasiado largo (máx. 120).";
  if (!o.projectTypes.includes(v.projectType)) e.projectType = "Selecciona un tipo de proyecto.";
  if (v.budget && !o.budgets.includes(v.budget)) e.budget = "Selecciona una opción válida.";
  if (v.timeline && !o.timelines.includes(v.timeline)) e.timeline = "Selecciona una opción válida.";
  const m = v.message.trim();
  if (m.length < 10) e.message = "Cuéntanos un poco más (mínimo 10 caracteres).";
  else if (m.length > 2000) e.message = "El mensaje es demasiado largo (máx. 2000).";
  return e;
}
