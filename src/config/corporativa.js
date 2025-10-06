export const landingData = {
  theme: {
    primaryColor: "#1f2937", // gris oscuro
    secondaryColor: "#4f46e5", // azul corporativo
    backgroundColor: "#f9fafb",
    font: "Inter, sans-serif",
  },
  navbar: {
    logo: "/logos/corporativa.svg",
    links: [
      { label: "Inicio", href: "#home" },
      { label: "Servicios", href: "#services" },
      { label: "Nosotros", href: "#about" },
      { label: "Contacto", href: "#contact" },
    ],
  },
  hero: {
    title: "Soluciones corporativas a tu medida",
    subtitle: "Impulsamos tu negocio con tecnología y diseño profesional.",
    image: "/images/hero-corporativa.png",
    ctaPrimary: { text: "Contáctanos", href: "#contact" },
    ctaSecondary: { text: "Conocé nuestros servicios", href: "#services" },
  },
  services: [
    { title: "Consultoría", description: "Análisis y estrategias para tu empresa.", icon: "/icons/consulting.svg" },
    { title: "Desarrollo", description: "Software a medida que potencia tu negocio.", icon: "/icons/development.svg" },
    { title: "Soporte", description: "Asistencia 24/7 para tu infraestructura.", icon: "/icons/support.svg" },
  ],
    testimonials: [
    { name: "Juan Pérez", role: "CEO - Empresa X", message: "Excelente servicio, nos ayudaron a crecer." },
    { name: "María López", role: "Directora - Compañía Y", message: "Muy profesionales y atentos a cada detalle." },
  ],
  cta: {
    text: "Listo para llevar tu empresa al siguiente nivel?",
    buttonText: "Hablemos",
    buttonLink: "#contact",
  },
footer: {
  text: "© 2025 Corporativa Solutions. Todos los derechos reservados.",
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
}
