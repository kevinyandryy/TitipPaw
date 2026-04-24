"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { PawPrint, Facebook, Instagram, Twitter, Youtube, Heart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const footerLinks = {
  services: [
    { label: "Penitipan Hewan", href: "#" },
    { label: "Perawatan Hewan", href: "#" },
    { label: "Penitipan Harian", href: "#" },
    { label: "Perawatan Spa", href: "#" },
  ],
  company: [
    { label: "Tentang Kami", href: "#" },
    { label: "Tim Kami", href: "#" },
    { label: "Karir", href: "#" },
    { label: "Kontak", href: "#" },
  ],
  support: [
    { label: "Tanya Jawab", href: "#" },
    { label: "Syarat Ketentuan", href: "#" },
    { label: "Kebijakan Privasi", href: "#" },
    { label: "Kebijakan Pengembalian Dana", href: "#" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Youtube, href: "#", label: "Youtube" },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo animation
      gsap.fromTo(
        logoRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Links columns animation
      const columns = linksRef.current?.querySelectorAll(".footer-column");
      if (columns) {
        gsap.fromTo(
          columns,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            scrollTrigger: {
              trigger: linksRef.current,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Individual link hover effects
        const links = linksRef.current?.querySelectorAll("a");
        links?.forEach((link) => {
          link.addEventListener("mouseenter", () => {
            gsap.to(link, {
              x: 5,
              color: "var(--orange)",
              duration: 0.2,
            });
          });
          link.addEventListener("mouseleave", () => {
            gsap.to(link, {
              x: 0,
              color: "",
              duration: 0.2,
            });
          });
        });
      }

      // Social icons animation
      const socialIcons = socialRef.current?.querySelectorAll(".social-icon");
      if (socialIcons) {
        gsap.fromTo(
          socialIcons,
          { opacity: 0, scale: 0, rotation: -180 },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: socialRef.current,
              start: "top 95%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Social icon hover effects
        socialIcons.forEach((icon) => {
          icon.addEventListener("mouseenter", () => {
            gsap.to(icon, {
              scale: 1.2,
              rotation: 15,
              backgroundColor: "var(--orange)",
              duration: 0.3,
            });
          });
          icon.addEventListener("mouseleave", () => {
            gsap.to(icon, {
              scale: 1,
              rotation: 0,
              backgroundColor: "",
              duration: 0.3,
            });
          });
        });
      }

      // Paw print walking animation
      const pawPrints = document.querySelectorAll(".footer-paw");
      gsap.fromTo(
        pawPrints,
        { opacity: 0, scale: 0 },
        {
          opacity: 0.1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Heart beat animation
      gsap.to(".heart-icon", {
        scale: 1.2,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative bg-foreground pt-16 pb-8 text-white overflow-hidden">
      {/* Background Paw Prints */}
      <div className="absolute inset-0 pointer-events-none">
        <PawPrint className="footer-paw absolute left-[10%] top-[20%] h-24 w-24 text-white/5 -rotate-12" />
        <PawPrint className="footer-paw absolute right-[15%] top-[30%] h-16 w-16 text-white/5 rotate-12" />
        <PawPrint className="footer-paw absolute left-[30%] bottom-[40%] h-20 w-20 text-white/5" />
        <PawPrint className="footer-paw absolute right-[25%] bottom-[20%] h-14 w-14 text-white/5 -rotate-45" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Logo & Description */}
          <div ref={logoRef} className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/images/titippaw-logo.png"
                alt="TitipPaw"
                width={60}
                height={60}
                className="rounded-xl"
              />
              <span className="text-2xl font-black">
                <span className="text-orange">Titip</span>
                <span className="text-blue">Paw</span>
              </span>
            </div>
            <p className="mb-6 text-sm text-white/70 leading-relaxed">
              Hotel hewan peliharaan terpercaya Anda yang menyediakan layanan penitipan, perawatan, dan penitipan harian premium. Kami memperlakukan hewan peliharaan Anda seperti keluarga karena mereka pantas mendapatkan yang terbaik!
            </p>

            {/* Social Links */}
            <div ref={socialRef} className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="social-icon flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-orange"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div ref={linksRef} className="grid grid-cols-3 gap-8 lg:col-span-3">
            <div className="footer-column">
              <h4 className="mb-4 font-bold text-orange">Layanan</h4>
              <ul className="space-y-2">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-orange"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="mb-4 font-bold text-blue">Perusahaan</h4>
              <ul className="space-y-2">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-blue"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="mb-4 font-bold text-orange">Bantuan</h4>
              <ul className="space-y-2">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 transition-colors hover:text-orange"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-sm text-white/50">
              © 2026 TitipPaw. All rights reserved.
            </p>
            <p className="flex items-center gap-1 text-sm text-white/50">
              Dibuat dengan <Heart className="heart-icon h-4 w-4 text-orange" /> untuk anabul dimanapun
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
