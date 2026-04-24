import { Navbar } from "@/components/landing/navbar";
import { CTASection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 pt-24">
        <CTASection />
      </div>
      <Footer />
    </main>
  );
}
