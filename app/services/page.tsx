import { Navbar } from "@/components/landing/navbar";
import { ServicesSection } from "@/components/landing/services-section";
import { Footer } from "@/components/landing/footer";

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 pt-24">
        <ServicesSection />
      </div>
      <Footer />
    </main>
  );
}
