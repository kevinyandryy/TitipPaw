"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Sarah Johnson",
    pet: "Pemilik Max (Golden Retriever)",
    content: "TitipPaw memberikan liburan terbaik untuk Max selama kami pergi. Pembaruan hariannya luar biasa dan dia pulang dengan sangat bahagia!",
    rating: 5,
    avatar: "SJ",
  },
  {
    name: "Michael Chen",
    pet: "Pemilik Whiskers (Kucing Persia)",
    content: "Saya grogi meninggalkan kucing saya untuk pertama kalinya, tetapi staf TitipPaw sangat perhatian dan profesional.",
    rating: 5,
    avatar: "MC",
  },
  {
    name: "Emily Rodriguez",
    pet: "Pemilik Buddy & Bella",
    content: "Kedua anjing saya sangat suka pergi ke TitipPaw! Fasilitasnya bersih dan staf memperlakukan mereka seperti keluarga.",
    rating: 5,
    avatar: "ER",
  },
  {
    name: "David Kim",
    pet: "Pemilik Luna (Kucing Siam)",
    content: "Layanan perawatannya fantastis! Luna selalu pulang dengan penampilan dan wangi yang luar biasa. Sangat direkomendasikan!",
    rating: 5,
    avatar: "DK",
  },
];

export function TestimonialsSection() {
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

      // Cards animation with 3D flip effect
      const cards = cardsRef.current?.querySelectorAll(".testimonial-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { 
            opacity: 0, 
            rotateY: -90,
            scale: 0.8,
          },
          {
            opacity: 1,
            rotateY: 0,
            scale: 1,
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

        // Stars animation
        cards.forEach((card) => {
          const stars = card.querySelectorAll(".star-icon");
          
          gsap.fromTo(
            stars,
            { opacity: 0, scale: 0, rotation: -180 },
            {
              opacity: 1,
              scale: 1,
              rotation: 0,
              duration: 0.4,
              stagger: 0.1,
              ease: "back.out(2)",
              scrollTrigger: {
                trigger: card,
                start: "top 75%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // Hover effect
          card.addEventListener("mouseenter", () => {
            gsap.to(card, {
              scale: 1.03,
              y: -5,
              boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
              duration: 0.3,
            });
            gsap.to(stars, {
              scale: 1.2,
              duration: 0.3,
              stagger: 0.05,
            });
          });

          card.addEventListener("mouseleave", () => {
            gsap.to(card, {
              scale: 1,
              y: 0,
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              duration: 0.3,
            });
            gsap.to(stars, {
              scale: 1,
              duration: 0.3,
              stagger: 0.05,
            });
          });
        });
      }

      // Quote icon floating animation
      gsap.to(".quote-icon", {
        y: -5,
        rotation: 10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.3,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 bg-background overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-orange/5 blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-72 w-72 rounded-full bg-blue/5 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        {/* Title */}
        <div ref={titleRef} className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-black text-foreground md:text-5xl">
            Apa Kata <span className="text-orange">Orang Tua Anabul</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Jangan hanya percaya kata-kata kami - dengarkan langsung dari pelanggan kami yang bahagia
          </p>
        </div>

        {/* Testimonials Grid */}
        <div
          ref={cardsRef}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          style={{ perspective: "1000px" }}
        >
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="testimonial-card relative cursor-pointer border-2 border-transparent transition-colors hover:border-blue/20"
              style={{ transformStyle: "preserve-3d" }}
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="quote-icon absolute -top-3 right-4 h-10 w-10 text-orange/20" />

                {/* Stars */}
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="star-icon h-5 w-5 fill-orange text-orange"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                  &ldquo;{testimonial.content}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-orange to-blue text-sm font-bold text-white">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-foreground">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.pet}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
