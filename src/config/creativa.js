// config/creativa.js
export const landingData = {
  theme: {
    font: "Poppins, sans-serif",
    primaryColor: "#f43f5e",    // rosa
    secondaryColor: "#facc15",  // amarillo
    backgroundColor: "#fff7ed",
    textColor: "#111827",
  },
  navbar: {
    logo: "Creativa",
    links: [
      { label: "Inicio", href: "#home" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Servicios", href: "#services" },
      { label: "Contacto", href: "#contact" },
    ],
  },
  hero: {
    title: "Diseño que inspira y emociona",
    subtitle: "Transformamos ideas en experiencias visuales únicas.",
    image: "/images/hero-creativa.png",
    ctaPrimary: { text: "Ver portfolio", href: "#portfolio" },
    ctaSecondary: { text: "Contáctanos", href: "#contact" },
  },
  services: [
    {
      title: "Branding creativo",
      description: "Creamos identidades visuales memorables y coherentes.",
      icon: "/icons/branding.svg",
    },
    {
      title: "Diseño web",
      description: "Páginas impactantes, funcionales y optimizadas.",
      icon: "/icons/web-design.svg",
    },
    {
      title: "Marketing digital",
      description: "Estrategias que conectan con tu audiencia y generan ventas.",
      icon: "/icons/marketing.svg",
    },
  ],
  portfolio: [
    {
      title: "Proyecto A",
      description: "Rediseño de identidad visual para startup tecnológica.",
      image: "/images/portfolio-a.png",
    },
    {
      title: "Proyecto B",
      description: "Landing page para campaña de producto innovador.",
      image: "/images/portfolio-b.png",
    },
    {
      title: "Proyecto C",
      description: "Campaña digital para marca de moda sostenible.",
      image: "/images/portfolio-c.png",
    },
  ],
  testimonials: [
    {
      name: "Ana López",
      role: "CEO, Startup X",
      text: "El equipo creativo superó nuestras expectativas. La identidad de nuestra marca ahora comunica exactamente lo que queremos.",
      avatar: "/images/testimonial-ana.png",
    },
    {
      name: "Carlos Pérez",
      role: "Fundador, Empresa Y",
      text: "El diseño web fue impecable. Captó la esencia de nuestro proyecto y aumentó nuestras conversiones.",
      avatar: "/images/testimonial-carlos.png",
    },
  ],
  cta: {
    text: "¿Listo para transformar tu proyecto con creatividad?",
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
};
