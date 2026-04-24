import { Navbar } from "@/components/landing/navbar";
import { FeaturesSection } from "@/components/landing/features-section";
import { Footer } from "@/components/landing/footer";

export default function FeaturesPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 pt-24 bg-gradient-to-br from-orange-light/30 to-blue-light/30">
        <FeaturesSection />
      </div>
      <Footer />
    </main>
  );
}
