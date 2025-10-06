export const landingData = {
  theme: {
    primaryColor: "#0f172a", // fondo oscuro
    secondaryColor: "#4f46e5", // botones y detalles
    accentColor: "#facc15", // acentos y highlights
    font: "Poppins, sans-serif",
    textColor: "#f8fafc",
  },
  navbar: {
    logo: "/logos/moderna.svg",
    links: [
      { label: "Inicio", href: "#home" },
      { label: "Servicios", href: "#services" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Contacto", href: "#contact" },
    ],
  },
  hero: {
    title: "Impacto visual que convierte",
    subtitle: "Landing moderna, con estilo, colores y diseño que destaca tu marca.",
    image: "/images/hero-moderna.png",
    ctaPrimary: { text: "Comenzar", href: "#contact" },
    ctaSecondary: { text: "Ver Portfolio", href: "#portfolio" },
  },
  services: [
    { title: "Diseño Creativo", description: "Experiencias visuales que capturan la atención.", icon: "/icons/design.svg" },
    { title: "Marketing Digital", description: "Estrategias dinámicas para tu público objetivo.", icon: "/icons/marketing.svg" },
    { title: "Desarrollo Web", description: "Páginas modernas, rápidas y con estilo.", icon: "/icons/development.svg" },
  ],
  testimonials: [
    { name: "María P.", text: "El diseño moderno realmente transformó nuestra imagen online." },
    { name: "Juan L.", text: "Landing profesional, llamativa y muy fácil de navegar." },
  ],
  cta: {
    text: "¿Querés una landing que realmente destaque?",
    buttonText: "Hablemos",
    buttonLink: "#contact",
  },
  footer: {
    text: "© 2025 Moderna Solutions. Todos los derechos reservados.",
    links: [
      { label: "Política de Privacidad", href: "#privacy" },
      { label: "Términos y Condiciones", href: "#terms" },
    ],
    social: [
      { name: "Facebook", href: "https://facebook.com/empresa", icon: "/icons/facebook.svg" },
      { name: "Instagram", href: "https://instagram.com/empresa", icon: "/icons/instagram.svg" },
      { name: "LinkedIn", href: "https://linkedin.com/company/empresa", icon: "/icons/linkedin.svg" },
    ],
    contact: {
      email: "contacto@empresa.com",
      whatsapp: "5491123456789",
    },
  },
};
