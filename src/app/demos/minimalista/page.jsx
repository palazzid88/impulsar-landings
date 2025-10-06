import { landingData } from "@/config/minimalista";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function MinimalistaLanding() {
  const { navbar, hero, services, testimonials, cta, footer, theme } = landingData;

  return (
    <main style={{ fontFamily: theme.font, backgroundColor: theme.primaryColor, color: theme.textColor }}>
      <Navbar {...navbar} theme={theme} />
      <Hero {...hero} theme={theme} />
      <Services services={services} theme={theme} />
      {testimonials && <Testimonials testimonials={testimonials} theme={theme} />}
      <CTASection ctas={[cta]} theme={theme} />
      <Footer {...footer} theme={theme} />
    </main>
  );
}
