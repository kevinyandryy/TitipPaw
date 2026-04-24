"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Home, Scissors, Heart, Sun, Moon, Utensils, Bath, Stethoscope } from "lucide-react";
import { BookingModal } from "@/components/booking/booking-modal";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Home,
    title: "Penitipan Hewan",
    description: "Ruangan luas dan nyaman untuk hewan peliharaan Anda dengan pengawasan dan perawatan 24/7.",
    color: "orange",
    idealFor: "Ideal untuk pemilik yang bepergian dan membutuhkan perawatan bermalam yang aman.",
    steps: ["Pilih tanggal menginap", "Bagikan rutinitas anabul", "Antar dan dapatkan pembaruan"],
    cta: "Pesan Penitipan",
  },
  {
    icon: Scissors,
    title: "Perawatan Hewan",
    description: "Layanan perawatan profesional untuk menjaga hewan peliharaan Anda tetap tampil terbaik.",
    color: "blue",
    idealFor: "Bagus untuk pemilik sibuk yang menginginkan hewan peliharaan yang bersih dan sehat.",
    steps: ["Pilih paket", "Tentukan waktu yang Anda inginkan", "Jemput anabul Anda"],
    cta: "Pesan Perawatan",
  },
  {
    icon: Sun,
    title: "Penitipan Harian",
    description: "Aktivitas siang hari yang aman dan menyenangkan untuk anabul Anda.",
    color: "orange",
    idealFor: "Terbaik untuk hari kerja ketika hewan peliharaan Anda membutuhkan teman dan waktu bermain.",
    steps: ["Pilih jam penitipan", "Tambahkan catatan makan", "Nikmati dukungan perawatan langsung"],
    cta: "Pesan Penitipan Harian",
  },
  {
    icon: Moon,
    title: "Menginap Semalam",
    description: "Akomodasi menginap yang nyaman dengan rutinitas sebelum tidur.",
    color: "blue",
    idealFor: "Sempurna untuk perjalanan singkat dan liburan akhir pekan.",
    steps: ["Konfirmasi slot menginap", "Beri tahu kami kebiasaan tidur", "Bersantai selagi kami menjaga mereka"],
    cta: "Rencanakan Menginap",
  },
  {
    icon: Utensils,
    title: "Makanan Khusus",
    description: "Paket makanan khusus yang disesuaikan dengan kebutuhan diet hewan peliharaan Anda.",
    color: "orange",
    idealFor: "Membantu untuk hewan peliharaan dengan diet ketat atau jadwal makan khusus.",
    steps: ["Pilih preferensi makanan", "Tambahkan catatan alergi", "Setujui rencana pemberian makan"],
    cta: "Pesan Rencana Makanan",
  },
  {
    icon: Bath,
    title: "Perawatan Spa",
    description: "Sesi spa yang menenangkan untuk hewan peliharaan yang pantas mendapatkan perawatan ekstra.",
    color: "blue",
    idealFor: "Dirancang untuk hewan peliharaan yang membutuhkan ketenangan dan kenyamanan ekstra.",
    steps: ["Pilih opsi spa", "Bagikan sensitivitas kulit", "Biarkan hewan peliharaan Anda bersantai"],
    cta: "Pesan Sesi Spa",
  },
  {
    icon: Heart,
    title: "Pemeriksaan Kesehatan",
    description: "Termasuk pemantauan kesehatan rutin dan pemeriksaan kebugaran.",
    color: "orange",
    idealFor: "Bagus untuk pemilik yang menginginkan ketenangan pikiran pada setiap kunjungan.",
    steps: ["Daftarkan riwayat hewan", "Jadwalkan pemeriksaan", "Dapatkan umpan balik kesehatan"],
    cta: "Jadwalkan Pemeriksaan",
  },
  {
    icon: Stethoscope,
    title: "Dokter Hewan Siaga",
    description: "Dukungan dokter hewan 24/7 untuk ketenangan pikiran selama mereka menginap.",
    color: "blue",
    idealFor: "Penting untuk hewan peliharaan yang mungkin memerlukan perhatian medis yang cepat.",
    steps: ["Aktifkan dukungan darurat", "Tinggalkan kontak dokter", "Dapatkan bantuan kapan pun dibutuhkan"],
    cta: "Aktifkan Dukungan",
  },
];

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Cards stagger animation
      const cards = cardsRef.current?.querySelectorAll(".service-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 100, rotateX: -15 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
            stagger: {
              each: 0.1,
              from: "start",
            },
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Hover animation setup for each card
        cards.forEach((card) => {
          const icon = card.querySelector(".service-icon");

          card.addEventListener("mouseenter", () => {
            gsap.to(card, {
              scale: 1.05,
              y: -10,
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              duration: 0.3,
              ease: "power2.out",
            });
            gsap.to(icon, {
              scale: 1.2,
              rotation: 360,
              duration: 0.5,
              ease: "back.out(1.7)",
            });
          });

          card.addEventListener("mouseleave", () => {
            gsap.to(card, {
              scale: 1,
              y: 0,
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              duration: 0.3,
              ease: "power2.out",
            });
            gsap.to(icon, {
              scale: 1,
              rotation: 0,
              duration: 0.3,
              ease: "power2.out",
            });
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 bg-background overflow-hidden">
      {/* Background decorations */}
      <div className="absolute left-0 top-0 h-full w-full">
        <div className="absolute -left-32 top-20 h-64 w-64 rounded-full bg-orange/5 blur-3xl" />
        <div className="absolute -right-32 bottom-20 h-64 w-64 rounded-full bg-blue/5 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        {/* Section Title */}
        <div ref={titleRef} className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-black text-foreground md:text-5xl">
            <span className="text-orange">Layanan</span>{" "}
            <span className="text-blue">Premium Kami</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Pilih layanan yang Anda butuhkan, beri tahu kami tentang hewan peliharaan Anda, dan konfirmasi pesanan dalam hitungan menit.
          </p>
        </div>

        <div className="mb-10 grid gap-4 rounded-3xl bg-card/80 p-4 shadow-sm md:grid-cols-3">
          {[
            "1. Pilih layanan yang sesuai dengan kebutuhan hewan peliharaan Anda",
            "2. Bagikan rutinitas, pola makan, dan instruksi perawatan khusus",
            "3. Konfirmasi jadwal dan nikmati pembaruan dari tim kami",
          ].map((step) => (
            <div key={step} className="rounded-2xl bg-muted/60 px-4 py-3 text-sm font-medium text-foreground">
              {step}
            </div>
          ))}
        </div>

        {/* Services Grid */}
        <div
          ref={cardsRef}
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-4"
        >
          {services.map((service, index) => (
            <Card
              key={index}
              className="service-card group flex h-full cursor-pointer flex-col border-2 border-transparent transition-colors hover:border-orange/20"
            >
              <CardHeader className="text-center">
                <div
                  className={`service-icon mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
                    service.color === "orange"
                      ? "bg-orange/10 text-orange"
                      : "bg-blue/10 text-blue"
                  }`}
                >
                  <service.icon className="h-8 w-8" />
                </div>
                <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{service.idealFor}</p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col">
                <CardDescription className="text-center text-base">
                  {service.description}
                </CardDescription>

                <div className="mt-5 rounded-2xl bg-muted/50 p-4 text-left">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Alur Akses
                  </p>
                  <div className="space-y-2">
                    {service.steps.map((step, stepIndex) => (
                      <div key={step} className="flex items-start gap-2 text-sm text-foreground/80">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                            service.color === "orange" ? "bg-orange" : "bg-blue"
                          }`}
                        >
                          {stepIndex + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button 
                  onClick={() => setSelectedService(service.title)}
                  variant="outline" 
                  className="mt-5 w-full border-orange/20 hover:bg-orange hover:text-white"
                >
                  {service.cta}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={selectedService !== null} 
        onClose={() => setSelectedService(null)} 
        serviceTitle={selectedService || ""} 
      />
    </section>
  );
}
