import { landingData } from "@/config/creativa";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function CreativaLanding() {
  const { navbar, hero, services, portfolio, testimonials, cta, footer, theme } = landingData;

  return (
    <main style={{ fontFamily: theme.font, backgroundColor: theme.backgroundColor }}>
      <Navbar {...navbar} theme={theme} />
      <Hero {...hero} theme={theme} />
      <Services services={services} theme={theme} />
      <Portfolio portfolio={portfolio} theme={theme} />
      <Testimonials testimonials={testimonials} theme={theme} />
      <CTASection ctas={[cta]} theme={theme} />
      <Footer {...footer} theme={theme} />
    </main>
  );
}
