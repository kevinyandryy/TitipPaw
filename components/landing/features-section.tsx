"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Shield, Clock, Camera, MapPin, Award } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Shield,
    title: "Aman & Terlindungi",
    description: "Sistem keamanan mutakhir dan staf terlatih untuk memastikan keselamatan hewan peliharaan Anda.",
  },
  {
    icon: Clock,
    title: "Perawatan 24/7",
    description: "Perhatian dan perawatan setiap saat untuk sahabat tercinta Anda.",
  },
  {
    icon: Camera,
    title: "Kabar Langsung",
    description: "Kabar terbaru berupa foto dan video secara langsung agar Anda tidak tertinggal satupun momen.",
  },
  {
    icon: MapPin,
    title: "Lokasi Strategis",
    description: "Lokasi yang mudah diakses dengan ruang parkir yang luas.",
  },
  {
    icon: Award,
    title: "Staf Bersertifikat",
    description: "Tim kami dilatih dan bersertifikat dalam perawatan hewan peliharaan dan pertolongan pertama.",
  },
  {
    icon: Check,
    title: "Jaminan Kepuasan",
    description: "Kami jamin anabul Anda akan bersenang-senang mengibaskan ekornya!",
  },
];

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate left column heading
      gsap.fromTo(
        leftColRef.current,
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animate feature items with stagger
      const featureItems = rightColRef.current?.querySelectorAll(".feature-item");
      if (featureItems) {
        gsap.fromTo(
          featureItems,
          { opacity: 0, x: 100, scale: 0.8 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: rightColRef.current,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Add hover animations
        featureItems.forEach((item) => {
          const icon = item.querySelector(".feature-icon");
          const checkmark = item.querySelector(".checkmark");

          item.addEventListener("mouseenter", () => {
            gsap.to(item, {
              x: 10,
              backgroundColor: "rgba(var(--orange), 0.05)",
              duration: 0.3,
            });
            gsap.to(icon, {
              scale: 1.2,
              rotation: 15,
              duration: 0.3,
            });
            gsap.to(checkmark, {
              scale: 1.3,
              duration: 0.3,
            });
          });

          item.addEventListener("mouseleave", () => {
            gsap.to(item, {
              x: 0,
              backgroundColor: "transparent",
              duration: 0.3,
            });
            gsap.to(icon, {
              scale: 1,
              rotation: 0,
              duration: 0.3,
            });
            gsap.to(checkmark, {
              scale: 1,
              duration: 0.3,
            });
          });
        });
      }

      // Animated counter
      const countEl = document.querySelector(".pet-counter");
      if (countEl) {
        gsap.fromTo(
          countEl,
          { innerText: 0 },
          {
            innerText: 5000,
            duration: 2,
            ease: "power2.out",
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: countEl,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 bg-gradient-to-br from-orange-light/30 to-blue-light/30 overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 top-1/4 h-96 w-96 rounded-full bg-orange/10 blur-3xl" />
        <div className="absolute -left-20 bottom-1/4 h-80 w-80 rounded-full bg-blue/10 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Column */}
          <div ref={leftColRef}>
            <h2 className="mb-6 text-3xl font-black text-foreground md:text-5xl">
              Mengapa Memilih{" "}
              <span className="text-orange">Titip</span>
              <span className="text-blue">Paw</span>?
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Kami mengerti bahwa hewan peliharaan adalah keluarga Anda. Itulah mengapa kami memberikan perawatan berkualitas tertinggi dengan penuh cinta dan dedikasi.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-2xl bg-card p-4 text-center shadow-lg">
                <div className="pet-counter text-3xl font-black text-orange">0</div>
                <div className="text-sm text-muted-foreground">Anabul Bahagia</div>
              </div>
              <div className="rounded-2xl bg-card p-4 text-center shadow-lg">
                <div className="text-3xl font-black text-blue">10+</div>
                <div className="text-sm text-muted-foreground">Tahun Pengalaman</div>
              </div>
              <div className="rounded-2xl bg-card p-4 text-center shadow-lg">
                <div className="text-3xl font-black text-orange">4.9</div>
                <div className="text-sm text-muted-foreground">Peringkat</div>
              </div>
            </div>
          </div>

          {/* Right Column - Features List */}
          <div ref={rightColRef} className="space-y-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="feature-item flex items-start gap-4 rounded-xl p-4 transition-colors cursor-pointer"
              >
                <div className="checkmark flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-orange text-white">
                  <Check className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <feature.icon className="feature-icon h-5 w-5 text-blue" />
                    <h3 className="font-bold text-foreground">{feature.title}</h3>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
