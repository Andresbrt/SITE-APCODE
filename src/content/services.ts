import type { Service } from "./types";

/**
 * Servicios. Para agregar uno: añade un objeto con confirmed: true.
 * La ruta, el sitemap y los enlaces se generan solos.
 * "Consultoría y acompañamiento tecnológico" NO se incluye hasta que la empresa lo confirme.
 */
export const services: Service[] = [
  {
    slug: "desarrollo-web",
    confirmed: true,
    title: "Desarrollo de sitios y plataformas web",
    icon: "web",
    summary: "Sitios corporativos, portales y plataformas web rápidas, accesibles y fáciles de mantener.",
    seoTitle: "Desarrollo web y plataformas",
    seoDescription: "Desarrollo de sitios corporativos, portales y plataformas web con enfoque en rendimiento, accesibilidad y mantenimiento a largo plazo.",
    intro: "Diseñamos y construimos sitios y plataformas web pensados para que tus usuarios encuentren lo que buscan y para que tu equipo pueda mantenerlos sin complicaciones.",
    whatWeDo: [
      { title: "Sitios corporativos", text: "Presencia web clara, con páginas organizadas, buena velocidad y metadatos para buscadores." },
      { title: "Plataformas y portales", text: "Sistemas web con varias secciones, formularios, contenido administrable o áreas específicas por tipo de usuario." },
      { title: "Rendimiento y accesibilidad", text: "Cuidamos tiempos de carga, uso en móviles y navegación con teclado desde el inicio, no como ajuste final." },
    ],
    idealWhen: ["Necesitas un sitio nuevo o rehacer uno que ya no cumple su función.", "Quieres poder agregar contenido y páginas sin depender de rehacerlo todo.", "Buscas una base técnica sólida para crecer."],
    howWeWork: ["Definimos objetivos, público y estructura de contenidos.", "Diseñamos y construimos por entregas revisables.", "Publicamos y dejamos documentación para mantenerlo."],
    related: ["mantenimiento", "integraciones-api"],
  },
  {
    slug: "software-a-la-medida",
    confirmed: true,
    title: "Aplicaciones y software a la medida",
    icon: "code",
    summary: "Soluciones diseñadas según tus procesos y necesidades, no al revés.",
    seoTitle: "Software y aplicaciones a la medida",
    seoDescription: "Desarrollo de aplicaciones y software a la medida: análisis del proceso, diseño, construcción y puesta en marcha adaptados a cada proyecto.",
    intro: "Cuando las herramientas del mercado no encajan con tu forma de trabajar, desarrollamos software hecho para tu operación concreta.",
    whatWeDo: [
      { title: "Análisis de necesidades", text: "Entendemos primero el proceso y el problema para decidir qué conviene construir y qué no." },
      { title: "Desarrollo por etapas", text: "Priorizamos lo esencial para una primera versión utilizable y ampliamos con base en el uso real." },
      { title: "Código mantenible", text: "Estructura clara, pruebas cuando aportan valor y documentación para quien continúe el proyecto." },
    ],
    idealWhen: ["Tus procesos dependen de hojas de cálculo o herramientas que ya no alcanzan.", "Necesitas una aplicación interna o un producto propio.", "Quieres empezar con una versión acotada y crecer."],
    howWeWork: ["Acordamos alcance y prioridades.", "Entregamos avances que puedes probar.", "Ajustamos según tu retroalimentación antes del lanzamiento."],
    related: ["automatizacion", "integraciones-api"],
  },
  {
    slug: "automatizacion",
    confirmed: true,
    title: "Automatización de procesos",
    icon: "bolt",
    summary: "Eliminamos tareas manuales y repetitivas para ahorrar tiempo y reducir errores.",
    seoTitle: "Automatización de procesos",
    seoDescription: "Automatización de tareas y procesos repetitivos: flujos entre herramientas, generación de reportes y reducción de trabajo manual.",
    intro: "Identificamos tareas repetitivas en tu operación y las convertimos en flujos automáticos, confiables y fáciles de supervisar.",
    whatWeDo: [
      { title: "Flujos entre herramientas", text: "Los datos pasan de un sistema a otro sin copiar y pegar." },
      { title: "Reportes y notificaciones", text: "Información generada y enviada cuando se necesita." },
      { title: "Procesos con control", text: "Registros y avisos de error para saber qué ocurrió y corregirlo." },
    ],
    idealWhen: ["Tu equipo repite las mismas tareas cada día o semana.", "Se cometen errores por captura manual de datos.", "Quieres liberar tiempo para trabajo de más valor."],
    howWeWork: ["Mapeamos el proceso actual.", "Automatizamos primero lo que más impacto tiene.", "Medimos y ajustamos con tu equipo."],
    related: ["integraciones-api", "software-a-la-medida"],
  },
  {
    slug: "integraciones-api",
    confirmed: true,
    title: "Integraciones, APIs y conexión entre sistemas",
    icon: "link",
    summary: "Conectamos tus herramientas y datos para que trabajen como un solo sistema.",
    seoTitle: "Integraciones y desarrollo de APIs",
    seoDescription: "Integración de sistemas y desarrollo de APIs: conectamos aplicaciones, servicios y bases de datos de forma segura y documentada.",
    intro: "Conectamos las herramientas que ya usas y creamos las interfaces necesarias para que compartan información de forma segura.",
    whatWeDo: [
      { title: "Desarrollo de APIs", text: "Interfaces claras, documentadas y con autenticación adecuada." },
      { title: "Integración con servicios", text: "Pasarelas de pago, CRM, correo, facturación y otras plataformas con API disponible." },
      { title: "Sincronización de datos", text: "Datos consistentes entre sistemas, con manejo de errores." },
    ],
    idealWhen: ["Tienes varios sistemas que no se comunican entre sí.", "Necesitas exponer datos a otras aplicaciones o socios.", "Quieres conectar tu sitio con un CRM u otro servicio."],
    howWeWork: ["Revisamos qué sistemas y datos intervienen.", "Diseñamos la integración y sus casos de error.", "Probamos y documentamos el resultado."],
    related: ["automatizacion", "desarrollo-web"],
  },
  {
    slug: "mantenimiento",
    confirmed: true,
    title: "Mantenimiento y evolución de productos digitales",
    icon: "wrench",
    summary: "Corregimos, mejoramos y hacemos crecer tus productos digitales existentes.",
    seoTitle: "Mantenimiento y evolución de software",
    seoDescription: "Mantenimiento y evolución de software existente: corrección de errores, actualizaciones, mejoras de rendimiento y nuevas funciones.",
    intro: "Si ya tienes un sitio o aplicación, lo revisamos, lo estabilizamos y lo hacemos evolucionar sin partir de cero cuando no es necesario.",
    whatWeDo: [
      { title: "Revisión técnica", text: "Evaluamos el estado del código, dependencias y riesgos antes de proponer cambios." },
      { title: "Correcciones y actualizaciones", text: "Solución de errores y actualización de componentes para mantener la seguridad." },
      { title: "Nuevas funciones", text: "Mejoras incrementales a partir de las necesidades actuales del negocio." },
    ],
    idealWhen: ["Tu producto presenta fallos o está lento.", "El desarrollador original ya no está disponible.", "Quieres agregar funciones sin rehacer todo."],
    howWeWork: ["Hacemos un diagnóstico inicial.", "Acordamos prioridades de corrección y mejora.", "Aplicamos cambios en pasos pequeños y verificables."],
    related: ["desarrollo-web", "software-a-la-medida"],
  },
];
