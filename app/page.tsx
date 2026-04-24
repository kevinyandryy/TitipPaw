import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { CTASection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <div>
        <HeroSection />
      </div>

      <div>
        <FeaturesSection />
      </div>

      <div>
        <CTASection />
      </div>

      <Footer />
    </main>
  );
}
