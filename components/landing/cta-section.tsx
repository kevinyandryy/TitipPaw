"use client";

import { type FormEvent, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { PawPrint, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const pawsRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const petType = String(formData.get("petType") ?? "Pet");
    const message = String(formData.get("message") ?? "").trim();

    const subject = encodeURIComponent(
      `Booking consultation from ${name || "Website Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPet Type: ${petType}\n\nMessage:\n${message}`
    );

    toast({
      title: "Request ready to send",
      description: "Your email app is opening with the consultation details.",
    });

    window.location.href = `mailto:hello@titippaw.com?subject=${subject}&body=${body}`;
    form.reset();
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Content animation
      gsap.fromTo(
        contentRef.current,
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

      // Form animation
      gsap.fromTo(
        formRef.current,
        { opacity: 0, x: 100, rotateY: -15 },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Floating paws animation
      const paws = pawsRef.current?.querySelectorAll(".floating-paw");
      if (paws) {
        paws.forEach((paw, i) => {
          gsap.to(paw, {
            y: `${-20 + i * 5}`,
            x: `${10 - i * 5}`,
            rotation: `${15 - i * 10}`,
            duration: 3 + i * 0.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: i * 0.3,
          });
        });
      }

      // Contact items animation
      const contactItems = document.querySelectorAll(".contact-item");
      gsap.fromTo(
        contactItems,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.15,
          scrollTrigger: {
            trigger: contactItems[0],
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Input focus animations
      const inputs = document.querySelectorAll(".animated-input");
      inputs.forEach((input) => {
        input.addEventListener("focus", () => {
          gsap.to(input, {
            scale: 1.02,
            boxShadow: "0 0 20px rgba(var(--orange), 0.3)",
            duration: 0.3,
          });
        });

        input.addEventListener("blur", () => {
          gsap.to(input, {
            scale: 1,
            boxShadow: "none",
            duration: 0.3,
          });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 bg-gradient-to-br from-orange via-orange-dark to-blue overflow-hidden"
    >
      {/* Floating Paws Background */}
      <div ref={pawsRef} className="absolute inset-0 pointer-events-none">
        <PawPrint className="floating-paw absolute left-[5%] top-[20%] h-16 w-16 text-white/10" />
        <PawPrint className="floating-paw absolute right-[10%] top-[15%] h-12 w-12 text-white/10" />
        <PawPrint className="floating-paw absolute left-[15%] bottom-[25%] h-20 w-20 text-white/10" />
        <PawPrint className="floating-paw absolute right-[5%] bottom-[30%] h-14 w-14 text-white/10" />
        <PawPrint className="floating-paw absolute left-[40%] top-[10%] h-10 w-10 text-white/10" />
        <PawPrint className="floating-paw absolute right-[30%] bottom-[15%] h-18 w-18 text-white/10" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div ref={contentRef} className="text-white">
            <div className="mb-6 flex items-center gap-3">
              <Image
                src="/images/titippaw-logo.png"
                alt="TitipPaw"
                width={60}
                height={60}
                className="rounded-xl bg-white/20 p-2"
              />
              <h2 className="text-3xl font-black md:text-5xl">
                Siap untuk Memesan?
              </h2>
            </div>

            <p className="mb-8 text-lg text-white/90">
              Berikan anabul Anda liburan yang mereka pantas dapatkan! Hubungi kami hari ini dan mari buat kunjungan mereka tak terlupakan.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="contact-item flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm text-white/70">Hubungi Kami</div>
                  <div className="font-bold">+1 (555) 123-4567</div>
                </div>
              </div>

              <div className="contact-item flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm text-white/70">Email Kami</div>
                  <div className="font-bold">hello@titippaw.com</div>
                </div>
              </div>

              <div className="contact-item flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-sm text-white/70">Kunjungi Kami</div>
                  <div className="font-bold">123 Pet Street, Pawville, PW 12345</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div
            ref={formRef}
            className="rounded-3xl bg-white p-8 shadow-2xl"
            style={{ perspective: "1000px" }}
          >
            <h3 className="mb-6 text-2xl font-bold text-foreground">
              Pesan Konsultasi <span className="text-orange">Gratis</span>
            </h3>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Nama Anda
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  className="animated-input w-full rounded-xl border-2 border-muted bg-background px-4 py-3 transition-all focus:border-orange focus:outline-none"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Alamat Email
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  className="animated-input w-full rounded-xl border-2 border-muted bg-background px-4 py-3 transition-all focus:border-orange focus:outline-none"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Jenis Hewan
                </label>
                <select
                  name="petType"
                  className="animated-input w-full rounded-xl border-2 border-muted bg-background px-4 py-3 transition-all focus:border-orange focus:outline-none"
                >
                  <option>Anjing</option>
                  <option>Kucing</option>
                  <option>Keduanya</option>
                  <option>Lainnya</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Pesan
                </label>
                <textarea
                  name="message"
                  className="animated-input w-full rounded-xl border-2 border-muted bg-background px-4 py-3 transition-all focus:border-orange focus:outline-none"
                  rows={3}
                  placeholder="Beri tahu kami tentang hewan peliharaan Anda..."
                />
              </div>

              <Button
                type="submit"
                className="group w-full bg-orange py-6 text-lg font-bold text-white transition-all hover:bg-orange-dark hover:scale-105"
              >
                Kirim Pesan
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-2" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
