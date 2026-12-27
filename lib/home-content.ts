// Words and links for the Southline One home page (parent company design).
// Shared words (support line, service cards, touchpoint schedule, footer) still
// come from lib/content.ts, so edits made there keep showing up here.
import { routes, type Lang } from "./content";

export const PHONE_DISPLAY = "470-835-8620";

const VISIBILITY_CHECK = "https://visibility.southlineone.com";
const PULSE = "https://pulse.snaplinkmedia.com";

const studioMessage: Record<Lang, string> = {
  en: "Hi Southline One, I'd like to talk about a project for my business.",
  es: "Hola Southline One, quiero platicar sobre un proyecto para mi negocio.",
};

export const homeLinks = (lang: Lang) => ({
  check: VISIBILITY_CHECK,
  studio: `${routes.whatsapp}?text=${encodeURIComponent(studioMessage[lang])}`,
  snaplink: routes.exploreSnaplink,
  business: routes.businessPlatform,
  solo: routes.buildMySnaplink,
  living: routes.findLocalPro,
  pulse: PULSE,
});

type HomeDict = {
  nav: { services: string; companies: string; shop: string; contact: string; check: string; menu: string; close: string };
  hero: { h1: readonly string[]; place: string; primary: string; secondary: string; alt: string };
  about: { lead: string; body: string; alt: string };
  services: { h: string; ctas: readonly string[] };
  companies: {
    h: string;
    snaplink: { k: string; d: string; cta: string; alt: string };
    living: { k: string; d: string; cta: string; alt: string };
    solo: { k: string; d: string; cta: string };
    pulse: { k: string; d: string; cta: string };
  };
  demo: { h: string; d: string; pick: string; sample: string; screens: readonly { title: string; action: string }[] };
  shop: { h: string; d: string; items: readonly string[]; cta: string; alt: string };
  contact: { h: string; d: string; call: string; text: string; wa: string; check: string; alt: string };
};

export const home: Record<Lang, HomeDict> = {
  en: {
    nav: { services: "Services", companies: "Companies", shop: "The shop", contact: "Contact", check: "Free Visibility Check", menu: "Menu", close: "Close" },
    hero: {
      h1: ["Get found.", "Build trust.", "Grow."],
      place: "Small business growth company. Metro Atlanta. English and Spanish.",
      primary: "Get my free Visibility Check",
      secondary: "Call 470-835-8620",
      alt: "Two men reviewing printed proofs at a table in a production studio",
    },
    about: {
      lead: "Southline One is the company behind SnapLink.",
      body: "We help local businesses show up where customers are looking, then give them the tools to turn that attention into calls, bookings and sales. Strategy, software and hardware, all from one partner.",
      alt: "Downtown Atlanta skyline at night",
    },
    services: { h: "What does your business need right now?", ctas: ["Get my free Visibility Check", "Message us about a project", "See the business platform"] },
    companies: {
      h: "What we've built",
      snaplink: { k: "SnapLink", d: "One tap opens your whole business: profile, reviews, booking, payments and estimates. Your customer never downloads an app.", cta: "Visit SnapLink", alt: "Black SnapLink card with a gold SL crown logo standing on black stone" },
      living: { k: "Southline Living", d: "Where homeowners find ideas for every room, and the local pros who can build them.", cta: "Visit Southline Living", alt: "Warm open living room and kitchen with a fireplace" },
      solo: { k: "SnapLink Solo", d: "A profile and a tap card of your own. You don't need to own a business.", cta: "Visit SnapLink Solo" },
      pulse: { k: "SnapLink Pulse", d: "Video commercials and AI brand ambassadors, in campaigns you can measure.", cta: "Visit SnapLink Pulse" },
    },
    demo: {
      h: "The hardware stays. The destination changes.",
      d: "Put one SnapLink stand on your counter. You choose what it opens, any time you like, and never reprint a thing.",
      pick: "Choose what the stand opens",
      sample: "Sample screen",
      screens: [
        { title: "How did we do?", action: "Leave a Google review" },
        { title: "Today's special", action: "Order now" },
        { title: "Pick a time", action: "Book an appointment" },
        { title: "This weekend only", action: "Claim the offer" },
        { title: "Everything in one place", action: "Call, book, buy or pay" },
      ],
    },
    shop: {
      h: "Made in our own shop",
      d: "We design it, print it, cut it and program it ourselves. What your customer holds matches what they see on their phone.",
      items: ["NFC cards and tags", "Counter stands", "Business cards", "Signs and decals", "Branded apparel"],
      cta: "Message us about a project",
      alt: "Close view of the gold SL crown logo and NFC mark on a black card",
    },
    contact: { h: "Tell us about your business.", d: "Call, text or message us in English or Spanish.", call: "Call", text: "Text us", wa: "WhatsApp", check: "Get my free Visibility Check", alt: "Light trails from evening traffic on an Atlanta highway" },
  },
  es: {
    nav: { services: "Servicios", companies: "Empresas", shop: "El taller", contact: "Contacto", check: "Revisión gratis", menu: "Menú", close: "Cerrar" },
    hero: {
      h1: ["Que te encuentren.", "Genera confianza.", "Crece."],
      place: "Crecimiento para pequeños negocios. Metro Atlanta. En inglés y español.",
      primary: "Quiero mi revisión gratis",
      secondary: "Llama al 470-835-8620",
      alt: "Dos hombres revisan pruebas impresas en la mesa de un estudio de producción",
    },
    about: {
      lead: "Southline One es la empresa detrás de SnapLink.",
      body: "Ayudamos a los negocios locales a aparecer donde los clientes están buscando, y les damos las herramientas para convertir esa atención en llamadas, citas y ventas. Estrategia, software y hardware, todo con un solo socio.",
      alt: "El centro de Atlanta de noche",
    },
    services: { h: "¿Qué necesita tu negocio ahora mismo?", ctas: ["Quiero mi revisión gratis", "Escríbenos sobre tu proyecto", "Ver la plataforma de negocio"] },
    companies: {
      h: "Lo que hemos creado",
      snaplink: { k: "SnapLink", d: "Un toque abre todo tu negocio: perfil, reseñas, citas, pagos y cotizaciones. Tu cliente no descarga ninguna app.", cta: "Visitar SnapLink", alt: "Tarjeta SnapLink negra con el logo SL y su corona dorada sobre piedra negra" },
      living: { k: "Southline Living", d: "Donde los dueños de casa encuentran ideas para cada espacio, y a los profesionales locales que las hacen realidad.", cta: "Visitar Southline Living", alt: "Sala y cocina abiertas y cálidas con chimenea" },
      solo: { k: "SnapLink Solo", d: "Tu propio perfil y tu propia tarjeta. No necesitas tener un negocio.", cta: "Visitar SnapLink Solo" },
      pulse: { k: "SnapLink Pulse", d: "Comerciales en video y embajadores de marca con IA, en campañas que puedes medir.", cta: "Visitar SnapLink Pulse" },
    },
    demo: {
      h: "El hardware se queda. El destino cambia.",
      d: "Pon un solo soporte SnapLink en tu mostrador. Tú eliges qué abre, cuando quieras, sin volver a imprimir nada.",
      pick: "Elige qué abre el soporte",
      sample: "Pantalla de ejemplo",
      screens: [
        { title: "¿Cómo te atendimos?", action: "Dejar una reseña en Google" },
        { title: "Especial del día", action: "Ordenar ahora" },
        { title: "Elige tu horario", action: "Reservar una cita" },
        { title: "Solo este fin de semana", action: "Aprovechar la oferta" },
        { title: "Todo en un solo lugar", action: "Llama, reserva, compra o paga" },
      ],
    },
    shop: {
      h: "Hecho en nuestro propio taller",
      d: "Nosotros lo diseñamos, imprimimos, cortamos y programamos. Lo que tu cliente tiene en la mano combina con lo que ve en su teléfono.",
      items: ["Tarjetas y etiquetas NFC", "Soportes de mostrador", "Tarjetas de presentación", "Letreros y calcomanías", "Ropa con tu marca"],
      cta: "Escríbenos sobre tu proyecto",
      alt: "Detalle del logo SL con corona dorada y el símbolo NFC en una tarjeta negra",
    },
    contact: { h: "Cuéntanos de tu negocio.", d: "Llama, manda un texto o escríbenos en inglés o español.", call: "Llamar", text: "Mandar texto", wa: "WhatsApp", check: "Quiero mi revisión gratis", alt: "Luces del tráfico nocturno en una autopista de Atlanta" },
  },
};
