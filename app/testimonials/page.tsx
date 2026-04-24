import { Navbar } from "@/components/landing/navbar";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { Footer } from "@/components/landing/footer";

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 pt-24">
        <TestimonialsSection />
      </div>
      <Footer />
    </main>
  );
}
