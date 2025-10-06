import { landingData } from "@/config/corporativa";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";

export default function CorporativaLanding() {
  const { navbar, hero, services, cta, footer, theme, testimonials } = landingData;

  return (
    <main style={{ fontFamily: theme.font, backgroundColor: theme.backgroundColor, color: theme.primaryColor }}>
      <Navbar {...navbar} theme={theme} />
      <Hero {...hero} theme={theme} />
      <Services services={services} theme={theme} />
      {testimonials && <Testimonials testimonials={testimonials} theme={theme} />}
      <CTASection ctas={[cta]} theme={theme} />
      <Footer {...footer} theme={theme} />
    </main>
  );
}
