"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, PawPrint } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/services" },
  { label: "Fitur", href: "/features" },
  { label: "Testimoni", href: "/testimonials" },
  { label: "Harga", href: "/pricing" },
  { label: "Kontak", href: "/contact" },
];

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial animation
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        logoRef.current,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.6 }
      )
        .fromTo(
          linksRef.current?.querySelectorAll(".nav-link") || [],
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 },
          "-=0.3"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, x: 30 },
          { opacity: 1, x: 0, duration: 0.6 },
          "-=0.3"
        );

      // Scroll behavior
      ScrollTrigger.create({
        start: "top -80",
        onUpdate: (self) => {
          setIsScrolled(self.progress > 0);
        },
      });

      // Link hover animations
      const links = linksRef.current?.querySelectorAll(".nav-link");
      links?.forEach((link) => {
        const underline = link.querySelector(".nav-underline");

        link.addEventListener("mouseenter", () => {
          gsap.to(underline, {
            scaleX: 1,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        link.addEventListener("mouseleave", () => {
          gsap.to(underline, {
            scaleX: 0,
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  // Mobile menu animation
  useEffect(() => {
    if (mobileMenuRef.current) {
      if (isOpen) {
        gsap.to(mobileMenuRef.current, {
          height: "auto",
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
        });
        gsap.fromTo(
          mobileMenuRef.current.querySelectorAll(".mobile-link"),
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.3, stagger: 0.1, delay: 0.1 }
        );
      } else {
        gsap.to(mobileMenuRef.current, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.in",
        });
      }
    }
  }, [isOpen]);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div ref={logoRef}>
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/titippaw-logo.png"
                alt="TitipPaw"
                width={50}
                height={50}
                className="rounded-xl"
              />
              <span className="text-xl font-black">
                <span className="text-orange">Titip</span>
                <span className="text-blue">Paw</span>
              </span>
            </Link>
          </div>

          {/* Desktop Links */}
          <div ref={linksRef} className="hidden items-center gap-8 md:flex">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="nav-link relative text-sm font-medium text-foreground transition-colors hover:text-orange"
              >
                {link.label}
                <span className="nav-underline absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-orange" />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div ref={ctaRef} className="hidden md:block">
            <Button asChild className="bg-orange px-6 font-bold text-white transition-all hover:scale-105 hover:bg-orange-dark">
              <Link href="/contact" className="group">
                Pesan Sekarang
                <PawPrint className="ml-2 h-4 w-4 transition-transform group-hover:rotate-12" />
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange/10 text-orange md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          ref={mobileMenuRef}
          className="overflow-hidden opacity-0 md:hidden"
          style={{ height: 0 }}
        >
          <div className="flex flex-col gap-4 py-4">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className="mobile-link rounded-lg bg-muted px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-orange hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="w-full bg-orange py-6 font-bold text-white hover:bg-orange-dark">
              <Link href="/contact" onClick={() => setIsOpen(false)}>
                Pesan Sekarang
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
