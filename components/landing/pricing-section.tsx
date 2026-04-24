"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Crown, Star, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const pricingPlans = [
  {
    name: "Basic",
    price: "250",
    period: "ribu / malam",
    description: "Sempurna untuk kunjungan singkat",
    features: [
      "Kamar pribadi yang nyaman",
      "2 kali makan sehari",
      "Waktu jalan-jalan setiap hari",
      "Perawatan dasar",
      "Pembaruan foto",
    ],
    icon: Star,
    popular: false,
    color: "orange",
  },
  {
    name: "Premium",
    price: "450",
    period: "ribu / malam",
    description: "Pilihan terpopuler",
    features: [
      "Kamar suite yang luas",
      "3 makanan premium sehari",
      "Waktu bermain ekstra",
      "Layanan perawatan penuh",
      "Panggilan video dengan Anabul",
      "Perawatan Spa",
    ],
    icon: Crown,
    popular: true,
    color: "blue",
  },
  {
    name: "VIP",
    price: "750",
    period: "ribu / malam",
    description: "Pengalaman mewah paling utama",
    features: [
      "Kamar suite mewah pribadi",
      "Makanan adiboga",
      "Perhatian pribadi 24/7",
      "Paket spa lengkap",
      "Akses streaming langsung",
      "Layanan pribadi Anabul",
      "Layanan antar-jemput",
    ],
    icon: Sparkles,
    popular: false,
    color: "orange",
  },
];

export function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Cards animation with scale and rotation
      const cards = cardsRef.current?.querySelectorAll(".pricing-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { 
            opacity: 0, 
            y: 100,
            scale: 0.8,
            rotateX: 20,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Features animation
        cards.forEach((card, index) => {
          const features = card.querySelectorAll(".feature-check");
          const price = card.querySelector(".price-value");
          const icon = card.querySelector(".plan-icon");

          gsap.fromTo(
            features,
            { opacity: 0, x: -20 },
            {
              opacity: 1,
              x: 0,
              duration: 0.4,
              stagger: 0.1,
              delay: 0.3 + index * 0.2,
              scrollTrigger: {
                trigger: card,
                start: "top 75%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // Price counter animation
          if (price) {
            const targetValue = parseInt(price.getAttribute("data-value") || "0");
            gsap.fromTo(
              price,
              { innerText: 0 },
              {
                innerText: targetValue,
                duration: 1.5,
                snap: { innerText: 1 },
                delay: 0.5 + index * 0.2,
                scrollTrigger: {
                  trigger: card,
                  start: "top 75%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          }

          // Icon rotation on scroll
          if (icon) {
            gsap.to(icon, {
              rotation: 360,
              duration: 2,
              delay: 0.5,
              ease: "power1.inOut",
              scrollTrigger: {
                trigger: card,
                start: "top 75%",
                toggleActions: "play none none none",
              },
            });
          }

          // Hover effects
          card.addEventListener("mouseenter", () => {
            gsap.to(card, {
              scale: 1.05,
              y: -15,
              boxShadow: "0 30px 60px rgba(0,0,0,0.2)",
              duration: 0.4,
              ease: "power2.out",
            });
            gsap.to(icon, {
              scale: 1.3,
              rotation: "+=180",
              duration: 0.5,
            });
          });

          card.addEventListener("mouseleave", () => {
            gsap.to(card, {
              scale: 1,
              y: 0,
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
              duration: 0.4,
              ease: "power2.out",
            });
            gsap.to(icon, {
              scale: 1,
              duration: 0.3,
            });
          });
        });
      }

      // Popular badge pulse
      gsap.to(".popular-badge", {
        scale: 1.1,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 bg-gradient-to-br from-blue-light/30 to-orange-light/30 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute -left-20 top-1/3 h-80 w-80 rounded-full bg-orange/10 blur-3xl" />
        <div className="absolute -right-20 bottom-1/3 h-80 w-80 rounded-full bg-blue/10 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        {/* Title */}
        <div ref={titleRef} className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-black text-foreground md:text-5xl">
            Harga <span className="text-orange">Spesial</span>{" "}
            & <span className="text-blue">Transparan</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Pilih paket sempurna untuk teman berbulu Anda
          </p>
        </div>

        {/* Pricing Cards */}
        <div
          ref={cardsRef}
          className="grid gap-8 md:grid-cols-3"
          style={{ perspective: "1000px" }}
        >
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className={`pricing-card relative overflow-hidden transition-all ${
                plan.popular
                  ? "border-2 border-blue shadow-xl"
                  : "border-2 border-transparent"
              }`}
              style={{ transformStyle: "preserve-3d" }}
            >
              {plan.popular && (
                <div className="popular-badge absolute -right-8 top-6 rotate-45 bg-blue px-10 py-1 text-xs font-bold text-white">
                  TERPOPULER
                </div>
              )}

              <CardHeader className="text-center pb-0">
                <div
                  className={`plan-icon mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
                    plan.color === "orange"
                      ? "bg-orange/10 text-orange"
                      : "bg-blue/10 text-blue"
                  }`}
                >
                  <plan.icon className="h-8 w-8" />
                </div>
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>

              <CardContent className="pt-6">
                <div className="mb-6 text-center">
                  <span className="text-lg text-muted-foreground">Rp</span>
                  <span
                    className={`price-value text-5xl font-black ${
                      plan.color === "orange" ? "text-orange" : "text-blue"
                    }`}
                    data-value={plan.price}
                  >
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="feature-check flex items-center gap-2">
                      <Check
                        className={`h-5 w-5 ${
                          plan.color === "orange" ? "text-orange" : "text-blue"
                        }`}
                      />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className={`w-full py-6 font-bold transition-transform hover:scale-105 ${
                    plan.popular
                      ? "bg-blue hover:bg-blue-dark text-white"
                      : plan.color === "orange"
                      ? "bg-orange hover:bg-orange-dark text-white"
                      : "border-2 border-blue bg-transparent text-blue hover:bg-blue hover:text-white"
                  }`}
                >
                  Pesan Sekarang
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
