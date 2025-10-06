export const landingData = {
  theme: {
    primaryColor: "#f9fafb", // fondo claro
    secondaryColor: "#1f2937", // texto oscuro
    accentColor: "#4f46e5", // botones y detalles
    font: "Inter, sans-serif",
    textColor: "#1f2937",
  },
  navbar: {
    logo: "/logos/minimalista.svg",
    links: [
      { label: "Inicio", href: "#home" },
      { label: "Servicios", href: "#services" },
      { label: "Nosotros", href: "#about" },
      { label: "Contacto", href: "#contact" },
    ],
  },
hero: {
  title: "Simplicidad que convierte",
  subtitle: "Landing minimalista, limpia y efectiva para tu negocio.",
  image: "/images/hero-minimalista.png",
  ctaPrimary: { text: "Comenzar", href: "#contact" },
  ctaSecondary: { text: "Ver Servicios", href: "#services" }, // <-- agregar
},

  services: [
    { title: "Diseño Web", description: "Páginas limpias, rápidas y funcionales.", icon: "/icons/design.svg" },
    { title: "Marketing", description: "Estrategias simples que funcionan.", icon: "/icons/marketing.svg" },
    { title: "Consultoría", description: "Asesoramiento claro y directo.", icon: "/icons/consulting.svg" },
  ],
  testimonials: [
    { name: "Laura M.", text: "Excelente servicio, todo muy claro y rápido." },
    { name: "Carlos R.", text: "Me encantó la landing, simple pero profesional." },
  ],
  cta: {
    text: "¿Listo para lanzar tu proyecto minimalista?",
    buttonText: "Hablemos",
    buttonLink: "#contact",
  },
  footer: {
    text: "© 2025 Minimalista Solutions. Todos los derechos reservados.",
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
