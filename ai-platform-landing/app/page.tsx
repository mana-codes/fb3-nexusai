import NavHeader from './components/NavHeader';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import PricingSection from './components/PricingSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function Divider() {
  return (
    <div className="w-full h-px bg-gradient-to-r from-transparent via-forsythia/20 to-transparent" aria-hidden="true" />
  );
}

export default function Home() {
  return (
    <main>
      <NavHeader />

      <HeroSection />

      <Divider />

      <FeaturesSection />

      <Divider />

      <PricingSection />

      <Divider />

      <TestimonialsSection />

      <section id="cta" aria-label="Call to Action">
        {/* CTA section — to be built */}
      </section>

      <Footer />

      <BackToTop />
    </main>
  );
}
