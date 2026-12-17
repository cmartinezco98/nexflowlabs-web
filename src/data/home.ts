// Contenido de la home. Los datos de Alfred salen de alfred.nexflowlabs.co; el pedido de la demo es un ejemplo.

export const contactEmail = "contacto@nexflowlabs.co";
export const supportEmail = "soporte@nexflowlabs.co";
export const whatsappNumber = "+57 315 246 6020";
export const location = "Mosquera, Cundinamarca";

const mailBody = [
  "Hola, equipo de NexFlow Labs:",
  "",
  "Empresa o proyecto:",
  "Qué necesitamos (sitio web, aplicación, IA o soporte):",
  "Para cuándo lo necesitamos:",
].join("\n");

export const contactHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
  "Nuevo proyecto",
)}&body=${encodeURIComponent(mailBody)}`;

export const whatsappHref = `https://wa.me/573152466020?text=${encodeURIComponent(
  "Hola, NexFlow Labs. Quiero contarles sobre un proyecto.",
)}`;

export const alfredHref = "https://alfred.nexflowlabs.co/";

// WhatsApp con el mensaje ya escrito para un servicio concreto.
export const serviceWhatsappHref = (service: string) =>
  `https://wa.me/573152466020?text=${encodeURIComponent(`Hola, NexFlow Labs. Quiero información sobre ${service}.`)}`;

// Fichas de confianza junto al título: solo datos confirmados.
// Pendiente: calificación y número de reseñas de Google cuando existan (no inventar cifras).
export const trustChips = ["Equipo en Mosquera, Cundinamarca", "Atención por WhatsApp y correo", "Alfred: 14 días gratis, sin tarjeta"] as const;

// Zona de servicio PROPUESTA para SEO local: confirmar con NexFlow antes de publicar en el sitio.
export const zones = ["Mosquera", "Funza", "Madrid", "Bogotá", "Sabana de Bogotá"] as const;

export const services = [
  {
    slug: "web",
    name: "Desarrollo web",
    detail: "Sitios y landing pages",
    icon: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
    text: "Una página clara que explica qué hace su negocio y lleva a sus clientes a escribirle, comprar o reservar.",
    examples: ["Sitio de empresa", "Landing page", "Catálogo en línea"],
  },
  {
    slug: "apps",
    name: "Aplicaciones",
    detail: "Web y móviles",
    icon: "M7 2h10v20H7zM11 18h2M3 8v8M21 8v8",
    text: "Herramientas a la medida para vender, tomar pedidos o llevar su operación. Alfred, nuestra carta QR para restaurantes, es una de ellas.",
    examples: ["Aplicación web", "Aplicación móvil", "Panel de administración"],
  },
  {
    slug: "soporte",
    name: "Soporte técnico",
    detail: "Mantenimiento y ayuda",
    icon: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.8-.7-.7-2.8z",
    text: "Mantenemos sus sistemas al día y atendemos cuando algo falla, para que su equipo siga trabajando.",
    examples: ["Mantenimiento", "Ajustes y mejoras", "Atención de fallas"],
  },
  {
    slug: "ia-agentes",
    name: "Chatbots y agentes de IA",
    detail: "Atención automática",
    icon: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8 10h.01M12 10h.01M16 10h.01",
    text: "Asistentes que responden a sus clientes en WhatsApp o en su sitio, toman sus datos y pasan la conversación a una persona cuando hace falta.",
    examples: ["Chatbot para WhatsApp", "Asistente en su sitio web", "Agentes para tareas internas"],
  },
  {
    slug: "ia-marketing",
    name: "Marketing con IA",
    detail: "Contenido y campañas",
    icon: "M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1zM16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14",
    text: "Contenido para redes, anuncios y correos hecho más rápido con IA, con la voz de su marca y revisado por nuestro equipo.",
    examples: ["Contenido para redes", "Campañas de anuncios", "Correos y boletines"],
  },
  {
    slug: "ia-ventas",
    name: "Ventas y prospección con IA",
    detail: "Más clientes potenciales",
    icon: "M3 17l6-6 4 4 8-8M14 7h7v7",
    text: "Encontramos negocios que encajan con lo que usted vende y preparamos el primer contacto y el seguimiento para su equipo comercial.",
    examples: ["Listas de prospectos", "Mensajes de primer contacto", "Seguimiento de clientes"],
  },
  {
    slug: "ia-web",
    name: "Páginas web y landings con IA",
    detail: "Lanzamiento más rápido",
    icon: "M3 5h18v14H3zM3 9h18M12 12v5M9.5 14.5h5",
    text: "Sitios y landing pages hechos con ayuda de IA para salir antes, con textos e imágenes pensados para su cliente.",
    examples: ["Landing para campañas", "Sitio con asistente integrado", "Textos e imágenes con IA"],
  },
  {
    slug: "ia-consultoria",
    name: "Consultoría y auditoría con IA",
    detail: "Dónde usar la IA",
    icon: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.35-4.35",
    text: "Revisamos sus procesos y herramientas y le decimos dónde la IA le ahorra tiempo o dinero, y cómo empezar sin riesgos.",
    examples: ["Diagnóstico de procesos", "Revisión de herramientas", "Plan para adoptar IA"],
  },
] as const;

// Proyectos hechos por NexFlow Labs para clientes, además de Alfred.
export const projects = [
  {
    name: "Raíz de Lulo",
    kind: "Tienda en línea",
    href: "https://raizdelulo.com/",
    domain: "raizdelulo.com",
    text: "Tienda de ropa y accesorios para mujer y hombre con varias marcas: catálogo por categoría y por marca, favoritos, carrito y pago del pedido en línea.",
    tags: ["Tienda en línea", "Catálogo por marca", "Shopify"],
  },
  {
    name: "Latente Estudio",
    kind: "Sitio de estudio creativo",
    href: "https://www.latentestudio.co/",
    domain: "latentestudio.co",
    text: "Sitio para un estudio de branding, fotografía y diseño editorial: portafolio con fotos y videos, sus seis servicios y contacto directo por WhatsApp.",
    tags: ["Portafolio con video", "Español e inglés", "Contacto por WhatsApp"],
  },
] as const;

export const audiences = ["Pymes y negocios locales", "Empresas medianas", "Emprendedores y startups"] as const;

export const navigation = [
  { label: "Servicios", href: "#servicios" },
  { label: "Alfred", href: "#alfred" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Cómo trabajamos", href: "#como-trabajamos" },
  { label: "Contacto", href: "#solicitud" },
] as const;

export const ticker = [
  "Sitios web",
  "Landing pages",
  "Aplicaciones web",
  "Aplicaciones móviles",
  "Paneles de administración",
  "Mantenimiento",
  "Soporte técnico",
  "Chatbots y agentes de IA",
  "Marketing con IA",
  "Prospección con IA",
  "Consultoría en IA",
] as const;

// Recorrido de dispositivos: cada servicio enfoca la pantalla donde vive.
export const deviceServices = [
  { name: "Soporte técnico", device: "desktop", text: "Revisamos equipos, redes y programas cuando algo deja de funcionar." },
  { name: "Sitios web", device: "laptop", text: "Sitios rápidos que explican su negocio y le traen clientes." },
  { name: "Landing pages", device: "phone", text: "Una página enfocada en una campaña y en una sola acción." },
  { name: "Aplicaciones web", device: "laptop", text: "Herramientas a la medida que su equipo usa desde el navegador." },
  { name: "Aplicaciones móviles", device: "phone", text: "Apps para Android e iOS que sus clientes llevan en el bolsillo." },
  { name: "Paneles de administración", device: "desktop", text: "Pedidos, inventario y usuarios en un solo lugar." },
  { name: "Mantenimiento", device: "tablet", text: "Actualizaciones, copias de seguridad y ajustes para que todo siga andando." },
] as const;

export const workSteps = [
  { when: "Primero", name: "Conversamos", text: "Nos cuenta qué necesita y entendemos cómo funciona su negocio." },
  { when: "Después", name: "Construimos", text: "Diseñamos y desarrollamos, mostrándole avances para ajustar a tiempo." },
  { when: "Siempre", name: "Acompañamos", text: "Publicamos y le damos soporte cuando lo necesite." },
] as const;

// Recorrido de un pedido en Alfred, según alfred.nexflowlabs.co. Platos y precios de las pantallas son de ejemplo.
export const alfredStory = [
  { tab: "Carta", label: "Carta con IA", title: "Suba su carta", text: "Con una foto, un PDF o el texto, Alfred arma la carta digital." },
  { tab: "Pedido", label: "Pedido desde la mesa", title: "El cliente pide", text: "Escanea el QR de su mesa y pide desde el celular, sin descargar nada." },
  { tab: "Cocina", label: "Pantalla de cocina", title: "Llega a cocina", text: "El pedido aparece en vivo con el número de mesa." },
  { tab: "Pago", label: "Cobro con QR", title: "Paga sin datáfono", text: "Con Bre-B o Nequi." },
] as const;

export const sampleDishes = [
  { qty: 2, name: "Hamburguesa de la casa", price: 28000 },
  { qty: 1, name: "Papas rústicas", price: 12000 },
  { qty: 2, name: "Limonada de coco", price: 9000 },
] as const;

export const briefQuestions = [
  { key: "need", question: "¿Qué necesita?", options: ["Un sitio web", "Una aplicación", "Una solución con IA", "Soporte técnico", "Aún no lo sé"] },
  { key: "when", question: "¿Para cuándo?", options: ["Lo antes posible", "En 1 a 3 meses", "Sin fecha todavía"] },
  { key: "who", question: "¿Su negocio es…?", options: ["Pyme o negocio local", "Empresa mediana", "Emprendimiento o startup"] },
] as const;

export const faqs = [
  ["¿Cómo empezamos?", "Escríbanos por correo o WhatsApp contándonos qué necesita. Conversamos y le enviamos una propuesta con el alcance y el valor."],
  ["¿Trabajan con negocios pequeños?", "Sí. Trabajamos con pymes y negocios locales, empresas medianas y emprendedores que arrancan su primer producto."],
  ["¿Qué es Alfred?", "Nuestra carta QR para restaurantes, cafés y bares: el cliente pide desde la mesa y el pedido llega a cocina. Se puede probar 14 días gratis, sin tarjeta."],
  ["¿Ya es cliente y necesita ayuda?", `Escriba a ${supportEmail} o por WhatsApp al ${whatsappNumber}.`],
] as const;
