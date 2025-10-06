export const landingData = {
  theme: {
    primaryColor: "#f8fafc", // fondo claro
    secondaryColor: "#3b82f6", // botones y detalles
    font: "Inter, sans-serif",
    textColor: "#1f2937",
  },
  navbar: {
    logo: "/logos/servicios.svg",
    links: [
      { label: "Inicio", href: "#home" },
      { label: "Servicios", href: "#services" },
      { label: "Nosotros", href: "#about" },
      { label: "Contacto", href: "#contact" },
    ],
  },
  hero: {
    title: "Servicios profesionales a tu alcance",
    subtitle: "Ofrecemos soluciones adaptadas a cada necesidad.",
    image: "/images/hero-servicios.png",
    ctaPrimary: { text: "Solicitar Cotización", href: "#contact" },
    ctaSecondary: { text: "Ver Detalles", href: "#services" },
  },
  services: [
    { title: "Consultoría", description: "Asesoramiento especializado para tu negocio.", icon: "/icons/consulting.svg" },
    { title: "Desarrollo Web", description: "Páginas y apps a medida, eficientes y modernas.", icon: "/icons/development.svg" },
    { title: "Marketing Digital", description: "Campañas efectivas que generan resultados.", icon: "/icons/marketing.svg" },
  ],
  testimonials: [
    { name: "Ana G.", text: "Excelente atención y resultados concretos en tiempo récord." },
    { name: "Pedro M.", text: "El equipo entendió perfectamente lo que necesitábamos." },
  ],
  cta: {
    text: "¿Listo para potenciar tus servicios?",
    buttonText: "Hablemos",
    buttonLink: "#contact",
  },
  footer: {
    text: "© 2025 Servicios Plus. Todos los derechos reservados.",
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
