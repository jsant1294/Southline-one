// Hardcoded bilingual content for launch. No CMS.
// When integrating on the P520, replace this with the existing bilingual
// content infrastructure discovered in Phase 1 if it's stronger.

export type Lang = "en" | "es";

export type Dict = {
  nav: { growth: string; snaplink: string; studio: string; cta: string };
  hero: { eyebrow: string; h1: readonly string[]; support: string; primary: string; secondary: string; tag: string };
  router: { heading: string; cards: readonly { k: string; d: string; cta: string }[] };
  snaplink: {
    eyebrow: string; h: string; sub: string; copy: string; journey: readonly string[]; cta: string; ctaBusiness: string; ctaLocalPro: string; tapHint: string;
    demoLabel: string;
    profile: { name: string; tagline: string; verified: boolean; verifiedLabel: string; actions: readonly string[] };
    stats: readonly { label: string; value: string }[];
  };
  touchpoint: {
    h: string; hEmphasis: string; sub: string;
    benefits: readonly string[];
    stepsLabel: string;
    steps: readonly { k: string; title: string; body: string }[];
    schedule: readonly { when: string; dest: string }[];
    scheduleNote: string;
    slogan: readonly string[];
    expandEyebrow: string; expandH: string; expandCopy: string;
    modules: readonly string[];
    thesisLead: string; thesis: string;
    demoLabel: string;
  };
  final: { h: string; copy: string; buttons: readonly string[]; call: string; text: string; wa: string };
  footer: { role: string; area: string; privacy: string; terms: string; a11y: string; tagline: string; contactH: string; servicesH: string; services: readonly string[]; website: string };
  proofHead: { eyebrow: string; h: string };
};

export const content: Record<Lang, Dict> = {
  en: {
    nav: { growth: "Growth Services", snaplink: "SnapLink", studio: "SnapLink Studio", cta: "Grow My Business" },
    hero: {
      eyebrow: "Small Business Growth Partner — Metro Atlanta",
      h1: ["MORE VISIBILITY.", "MORE TRUST.", "MORE CUSTOMERS.", "MORE GROWTH."],
      support:
        "Southline One provides the strategy and hands-on services. SnapLink connects your digital presence, customer actions and physical touchpoints in one business system.",
      primary: "Grow My Business",
      secondary: "Explore SnapLink",
      tag: "English & Spanish  ·  Digital + Physical + AI",
    },
    router: {
      heading: "What does your business need right now?",
      cards: [
        { k: "Get found on Google", d: "Google Business Profile, Search Console, local SEO, Maps visibility and review systems.", cta: "Improve My Google Presence" },
        { k: "Build or upgrade my business", d: "Websites, ecommerce, booking, customer portals and custom business systems.", cta: "Build with SnapLink Studio" },
        { k: "Connect everything with SnapLink", d: "Smart profiles, NFC hardware, QR touchpoints, customer actions and analytics.", cta: "See What SnapLink Does" },
      ],
    },
    snaplink: {
      eyebrow: "Created by Southline One",
      h: "MEET SNAPLINK",
      sub: "Turn every tap, scan and click into customer action.",
      copy: "SnapLink connects your business profile, smart hardware, reviews, booking, payments, estimates, products, offers and analytics — without requiring customers to download another app.",
      journey: ["Tap or scan", "Discover", "Trust", "Call, book, buy or pay"],
      cta: "Build My SnapLink",
      ctaBusiness: "Get the Business Platform",
      ctaLocalPro: "Find a Local Pro",
      tapHint: "Tap the card",
      demoLabel: "Demonstration",
      profile: { name: "Sample Studio", tagline: "Studio · Portraits · Events", verified: false, verifiedLabel: "Verified", actions: ["Call, book, buy or pay", "Book a session", "View gallery", "Save contact"] },
      stats: [{ label: "Taps this month", value: "—" }, { label: "Actions taken", value: "—" }, { label: "Repeat visitors", value: "—" }],
    },
    touchpoint: {
      h: "Not just a QR sign.",
      hEmphasis: "A smart business touchpoint.",
      sub: "Turn any counter into a customer action point. One tap or scan can send customers to reviews, booking, ordering, payments, specials, directions or their full SnapLink profile.",
      benefits: ["The hardware stays. The destination changes.", "No reprinting.", "No replacing signs.", "No app required."],
      stepsLabel: "How it works",
      steps: [
        { k: "Tap", title: "Tap", body: "A customer taps the SnapLink touchpoint or scans the QR code." },
        { k: "Connect", title: "Connect", body: "Their phone instantly opens the business experience. No app, no login, no friction." },
        { k: "Control", title: "Control", body: "You change what customers see and what action they take — anytime." },
      ],
      schedule: [
        { when: "Today", dest: "Google reviews" },
        { when: "Lunch", dest: "Today's special" },
        { when: "Tomorrow", dest: "Book appointment" },
        { when: "Weekend", dest: "Promotion" },
        { when: "Anytime", dest: "Full SnapLink profile" },
      ],
      scheduleNote: "Same hardware. You pick the destination.",
      slogan: ["One touchpoint.", "Unlimited customer actions."],
      expandEyebrow: "Start with the touchpoint. Grow into the platform.",
      expandH: "The touchpoint is your entry point into SnapLink.",
      expandCopy: "Begin with the tap experience. When you're ready, switch on more of the platform — no new hardware required.",
      modules: ["Reviews", "Booking", "Ordering", "Payments", "Estimates & invoices", "SnapLink Local", "Business tools", "Lucio AI"],
      thesisLead: "The bottom line",
      thesis: "You are not buying a sign. You are installing a customer touchpoint.",
      demoLabel: "Demonstration",
    },
    final: {
      h: "Your business does not need more disconnected tools.",
      copy: "Start with the help you need today. Southline One can improve your visibility, build your business experience or connect everything through SnapLink.",
      buttons: ["Grow My Business", "Build My SnapLink", "Start a Studio Project"],
      call: "Call", text: "Text", wa: "WhatsApp",
    },
    footer: { role: "Creator of SnapLink", area: "Serving Metro Atlanta and surrounding communities.", privacy: "Privacy", terms: "Terms", a11y: "Accessibility", tagline: "One Partner. One Strategy. One Goal. Your Growth.", contactH: "Contact", servicesH: "Services", services: ["Digital Media", "AI Concierge", "NFC Cards", "QR Systems", "Branding", "Photography"], website: "SouthlineOne.com" },
    proofHead: { eyebrow: "Proof", h: "Real businesses. Real SnapLink profiles." },
  },
  es: {
    nav: { growth: "Servicios de Crecimiento", snaplink: "SnapLink", studio: "SnapLink Studio", cta: "Hacer Crecer Mi Negocio" },
    hero: {
      eyebrow: "Socio de Crecimiento para Pequeños Negocios — Metro Atlanta",
      h1: ["MÁS VISIBILIDAD.", "MÁS CONFIANZA.", "MÁS CLIENTES.", "MÁS CRECIMIENTO."],
      support:
        "Southline One aporta la estrategia y los servicios prácticos. SnapLink conecta tu presencia digital, las acciones de tus clientes y tus puntos de contacto físicos en un solo sistema de negocio.",
      primary: "Hacer Crecer Mi Negocio",
      secondary: "Explorar SnapLink",
      tag: "Inglés y Español  ·  Digital + Físico + IA",
    },
    router: {
      heading: "¿Qué necesita tu negocio ahora mismo?",
      cards: [
        { k: "Aparecer en Google", d: "Perfil de Empresa en Google, Search Console, SEO local, visibilidad en Maps y sistemas de reseñas.", cta: "Mejorar Mi Presencia en Google" },
        { k: "Crear o mejorar mi negocio", d: "Sitios web, ecommerce, reservaciones, portales de clientes y sistemas de negocio a medida.", cta: "Crear con SnapLink Studio" },
        { k: "Conectar todo con SnapLink", d: "Perfiles inteligentes, hardware NFC, puntos QR, acciones de clientes y analíticas.", cta: "Ver Qué Hace SnapLink" },
      ],
    },
    snaplink: {
      eyebrow: "Creado por Southline One",
      h: "CONOCE SNAPLINK",
      sub: "Convierte cada toque, escaneo y clic en acción del cliente.",
      copy: "SnapLink conecta el perfil de tu negocio, hardware inteligente, reseñas, reservaciones, pagos, cotizaciones, productos, ofertas y analíticas — sin pedirle al cliente que descargue otra aplicación.",
      journey: ["Toca o escanea", "Descubre", "Confía", "Llama, reserva, compra o paga"],
      cta: "Crear Mi SnapLink",
      ctaBusiness: "Obtener la Plataforma de Negocio",
      ctaLocalPro: "Encuentra un Profesional Local",
      tapHint: "Toca la tarjeta",
      demoLabel: "Demostración",
      profile: { name: "Estudio de Ejemplo", tagline: "Estudio · Retratos · Eventos", verified: false, verifiedLabel: "Verificado", actions: ["Llama, reserva, compra o paga", "Reservar sesión", "Ver galería", "Guardar contacto"] },
      stats: [{ label: "Toques este mes", value: "—" }, { label: "Acciones realizadas", value: "—" }, { label: "Visitantes recurrentes", value: "—" }],
    },
    touchpoint: {
      h: "No es solo un letrero QR.",
      hEmphasis: "Es un punto de contacto inteligente.",
      sub: "Convierte cualquier mostrador en un punto de acción para el cliente. Un toque o escaneo puede llevar al cliente a reseñas, reservaciones, pedidos, pagos, ofertas, direcciones o su perfil completo de SnapLink.",
      benefits: ["El hardware se queda. El destino cambia.", "Sin reimprimir.", "Sin reemplazar letreros.", "Sin necesidad de app."],
      stepsLabel: "Cómo funciona",
      steps: [
        { k: "Toca", title: "Toca", body: "El cliente toca el punto de contacto SnapLink o escanea el código QR." },
        { k: "Conecta", title: "Conecta", body: "Su teléfono abre al instante la experiencia del negocio. Sin app, sin inicio de sesión, sin fricción." },
        { k: "Controla", title: "Controla", body: "Tú cambias lo que ven los clientes y qué acción realizan — cuando quieras." },
      ],
      schedule: [
        { when: "Hoy", dest: "Reseñas de Google" },
        { when: "Almuerzo", dest: "Especial del día" },
        { when: "Mañana", dest: "Reservar cita" },
        { when: "Fin de semana", dest: "Promoción" },
        { when: "Siempre", dest: "Perfil completo de SnapLink" },
      ],
      scheduleNote: "El mismo hardware. Tú eliges el destino.",
      slogan: ["Un punto de contacto.", "Acciones de cliente ilimitadas."],
      expandEyebrow: "Empieza con el punto de contacto. Crece hacia la plataforma.",
      expandH: "El punto de contacto es tu entrada a SnapLink.",
      expandCopy: "Empieza con la experiencia del toque. Cuando estés listo, activa más de la plataforma — sin hardware nuevo.",
      modules: ["Reseñas", "Reservaciones", "Pedidos", "Pagos", "Cotizaciones y facturas", "SnapLink Local", "Herramientas de negocio", "Lucio AI"],
      thesisLead: "En resumen",
      thesis: "No estás comprando un letrero. Estás instalando un punto de contacto con el cliente.",
      demoLabel: "Demostración",
    },
    final: {
      h: "Tu negocio no necesita más herramientas desconectadas.",
      copy: "Empieza con la ayuda que necesitas hoy. Southline One puede mejorar tu visibilidad, crear la experiencia de tu negocio o conectarlo todo con SnapLink.",
      buttons: ["Hacer Crecer Mi Negocio", "Crear Mi SnapLink", "Iniciar un Proyecto Studio"],
      call: "Llamar", text: "Texto", wa: "WhatsApp",
    },
    footer: { role: "Creador de SnapLink", area: "Sirviendo a Metro Atlanta y comunidades cercanas.", privacy: "Privacidad", terms: "Términos", a11y: "Accesibilidad", tagline: "Un Socio. Una Estrategia. Una Meta. Tu Crecimiento.", contactH: "Contacto", servicesH: "Servicios", services: ["Medios Digitales", "Concierge IA", "Tarjetas NFC", "Sistemas QR", "Branding", "Fotografía"], website: "SouthlineOne.com" },
    proofHead: { eyebrow: "Pruebas", h: "Negocios reales. Perfiles SnapLink reales." },
  },
};

// ── Destination registry ────────────────────────────────────────────────
// LAUNCH BLOCKER: every value in AUDIT below must be replaced with a REAL,
// verified (HTTP 200) destination before this page goes live. See
// DESTINATION-AUDIT.md for the checklist. Until then each falls back to the
// on-page #contact section so NO BUTTON IS DEAD — but a fallback is NOT a real
// intake, and the page is not launch-ready while any AUDIT value is unset.
//
// To wire the page: fill in the AUDIT block. Nothing else needs to change.

export const anchors = {
  router: "router",       // intent router section
  snaplink: "snaplink",   // flagship section
  contact: "contact",     // final CTA / contact section
} as const;

// Fallback used while a real destination is unknown. Scrolls to the on-page
// contact section so the click still does something visible.
const FALLBACK = "#contact";

// ▼▼▼ PRODUCTION WIRING VALUES ▼▼▼
const AUDIT = {
  // Growth-services intake engine (Grow My Business / Google Presence / Studio).
  // Separate funnel from the SnapLink tiers below. LEAVE BLANK until the
  // canonical production intake URL is verified — do NOT invent a path.
  // While blank: CANONICAL_INTAKE_URL_REQUIRED.
  intakeUrl: "" as string,

  // SnapLink destinations — VERIFIED live URLs provided by Jose.
  snaplinkHub: "https://snaplinkmedia.com",              // education hub (soft CTAs)
  snaplinkSolo: "https://solo.snaplinkmedia.com",        // Solo: everyone / individuals, no business
  snaplinkLocal: "https://snaplink.southlineone.com/en/local", // Local: every business (Business Platform)
  southlineLiving: "https://southlineliving.southlineone.com", // Living: homeowners find/hire local pros

  // Verified from the Southline One footer.
  phone: "+14708358620",   // 470-835-8620  -> tel: and sms:
  whatsapp: "14049925807", // 404-992-5807  -> wa.me/

  // Footer legal. Point at existing VERIFIED pages only; blank = launch gap.
  privacyEn: "", privacyEs: "",
  termsEn: "", termsEs: "",
  a11yEn: "", a11yEs: "",
} as const;
// ▲▲▲ everything below is derived — do not edit ▲▲▲

// Emitted (dev only) when the growth-services intake URL is still unset.
export const CANONICAL_INTAKE_URL_REQUIRED = !AUDIT.intakeUrl;

const withIntent = (intent: string) =>
  AUDIT.intakeUrl
    ? `${AUDIT.intakeUrl}${AUDIT.intakeUrl.includes("?") ? "&" : "?"}intent=${intent}`
    : FALLBACK;

export const routes = {
  // growth-services CTAs -> one intake engine, distinct intent slugs (flagged)
  growMyBusiness: withIntent("grow-my-business"),
  googlePresence: withIntent("google-presence"),
  buildStudio: withIntent("studio-project"),
  startStudio: withIntent("studio-project"),

  // SnapLink CTAs -> VERIFIED live destinations
  buildMySnaplink: AUDIT.snaplinkSolo,     // Solo funnel: everyone / individuals, no business
  businessPlatform: AUDIT.snaplinkLocal,   // Business Platform funnel: every business, full ecosystem
  findLocalPro: AUDIT.southlineLiving,     // Southline Living funnel: homeowners find/hire local pros
  seeSnaplink: AUDIT.snaplinkLocal,        // router card 3: "connect everything" -> Local (learn)
  exploreSnaplink: AUDIT.snaplinkHub,      // soft CTA: learn -> hub

  // contact — VERIFIED, wired
  call: AUDIT.phone ? `tel:${AUDIT.phone}` : FALLBACK,
  text: AUDIT.phone ? `sms:${AUDIT.phone}` : FALLBACK,
  whatsapp: AUDIT.whatsapp ? `https://wa.me/${AUDIT.whatsapp}` : FALLBACK,
} as const;

// Footer legal links, per-locale. Falls back to "#" only if unset.
export const legal = {
  en: { privacy: AUDIT.privacyEn || "#", terms: AUDIT.termsEn || "#", a11y: AUDIT.a11yEn || "#" },
  es: { privacy: AUDIT.privacyEs || "#", terms: AUDIT.termsEs || "#", a11y: AUDIT.a11yEs || "#" },
} as const;

// SnapLink + contact CTAs are all wired. The only remaining launch blocker is
// the growth-services intake URL.
export const ctasWired = !!AUDIT.intakeUrl && !!AUDIT.phone && !!AUDIT.whatsapp;
