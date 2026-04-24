"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PawPrint, Heart, Star } from "lucide-react";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const pawsRef = useRef<HTMLDivElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial states
      gsap.set([logoRef.current, titleRef.current, subtitleRef.current, buttonsRef.current], {
        opacity: 0,
        y: 50,
      });

      gsap.set(".paw-icon", {
        opacity: 0,
        scale: 0,
        rotation: -180,
      });

      gsap.set(".floating-element", {
        opacity: 0,
        scale: 0,
      });

      // Main timeline
      const tl = gsap.timeline({ defaults: { ease: "back.out(1.7)" } });

      // Logo animation with bounce
      tl.to(logoRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "elastic.out(1, 0.5)",
      })
        // Logo pulse
        .to(
          logoRef.current,
          {
            scale: 1.05,
            duration: 0.3,
            yoyo: true,
            repeat: 1,
          },
          "-=0.3"
        )
        // Title animation with split text effect simulation
        .to(
          titleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.5"
        )
        // Subtitle slides in
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
          "-=0.4"
        )
        // Buttons appear
        .to(
          buttonsRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
          "-=0.3"
        )
        // Paw icons scatter in
        .to(
          ".paw-icon",
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.5,
            stagger: {
              each: 0.1,
              from: "random",
            },
          },
          "-=0.3"
        )
        // Floating elements appear
        .to(
          ".floating-element",
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.15,
          },
          "-=0.3"
        );

      // Continuous floating animation for logo
      gsap.to(logoRef.current, {
        y: -15,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2,
      });

      // Continuous rotation for paw icons
      gsap.to(".paw-icon", {
        rotation: "+=10",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.2,
        delay: 2,
      });

      // Floating elements continuous animation
      gsap.to(".floating-element", {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.3,
        delay: 2,
      });

      // Parallax on mouse move
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const moveX = (clientX - centerX) / 50;
        const moveY = (clientY - centerY) / 50;

        gsap.to(".floating-element", {
          x: moveX * 2,
          y: moveY * 2,
          duration: 0.5,
          ease: "power2.out",
        });

        gsap.to(".paw-icon", {
          x: moveX,
          y: moveY,
          duration: 0.5,
          ease: "power2.out",
        });
      };

      window.addEventListener("mousemove", handleMouseMove);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-orange-light via-background to-blue-light"
    >
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-orange/10 blur-3xl" />
        <div className="absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-blue/10 blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 h-72 w-72 rounded-full bg-orange/10 blur-3xl" />
      </div>

      {/* Floating Paw Icons */}
      <div ref={pawsRef} className="absolute inset-0 pointer-events-none">
        <PawPrint className="paw-icon absolute left-[10%] top-[20%] h-8 w-8 text-orange/40" />
        <PawPrint className="paw-icon absolute right-[15%] top-[15%] h-6 w-6 text-blue/40" />
        <PawPrint className="paw-icon absolute left-[20%] bottom-[30%] h-10 w-10 text-orange/30" />
        <PawPrint className="paw-icon absolute right-[10%] bottom-[25%] h-7 w-7 text-blue/40" />
        <PawPrint className="paw-icon absolute left-[5%] top-[50%] h-5 w-5 text-orange/50" />
        <PawPrint className="paw-icon absolute right-[25%] top-[40%] h-9 w-9 text-blue/30" />
        <PawPrint className="paw-icon absolute left-[40%] top-[10%] h-6 w-6 text-orange/40" />
        <PawPrint className="paw-icon absolute right-[5%] top-[60%] h-8 w-8 text-blue/40" />
      </div>

      {/* Floating Decorative Elements */}
      <div ref={floatingRef} className="absolute inset-0 pointer-events-none">
        <div className="floating-element absolute left-[8%] top-[35%] flex h-12 w-12 items-center justify-center rounded-full bg-orange/20 backdrop-blur-sm">
          <Heart className="h-6 w-6 text-orange" />
        </div>
        <div className="floating-element absolute right-[12%] top-[30%] flex h-10 w-10 items-center justify-center rounded-full bg-blue/20 backdrop-blur-sm">
          <Star className="h-5 w-5 text-blue" />
        </div>
        <div className="floating-element absolute bottom-[35%] left-[15%] flex h-14 w-14 items-center justify-center rounded-full bg-blue/20 backdrop-blur-sm">
          <PawPrint className="h-7 w-7 text-blue" />
        </div>
        <div className="floating-element absolute bottom-[40%] right-[8%] flex h-11 w-11 items-center justify-center rounded-full bg-orange/20 backdrop-blur-sm">
          <Heart className="h-5 w-5 text-orange" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-20">
        {/* Logo */}
        <div ref={logoRef} className="mb-8">
          <Image
            src="/images/titippaw-logo.png"
            alt="TitipPaw Logo"
            width={280}
            height={280}
            className="drop-shadow-2xl"
            priority
          />
        </div>

        {/* Title */}
        <h1
          ref={titleRef}
          className="mb-6 text-center text-4xl font-black tracking-tight text-foreground md:text-6xl lg:text-7xl"
        >
          <span className="text-orange">Titip</span>
          <span className="text-blue">Paw</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="mb-10 max-w-2xl text-center text-lg text-muted-foreground md:text-xl lg:text-2xl"
        >
          Tempat hewan peliharaan Anda merasa seperti di rumah sendiri. Layanan hotel hewan peliharaan premium dengan penuh cinta, perawatan, dan pelukan tanpa henti!
        </p>

        {/* CTA Buttons */}
        <div ref={buttonsRef} className="flex flex-col gap-4 sm:flex-row">
          <Button
            size="lg"
            className="group relative overflow-hidden bg-orange px-8 py-6 text-lg font-bold text-white transition-all hover:bg-orange-dark hover:scale-105"
          >
            <span className="relative z-10">Pesan Sekarang</span>
            <PawPrint className="absolute -right-2 -top-2 h-12 w-12 rotate-12 text-white/20 transition-transform group-hover:rotate-45" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-blue px-8 py-6 text-lg font-bold text-blue transition-all hover:bg-blue hover:text-white hover:scale-105"
          >
            Pelajari Lebih Lanjut
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-muted-foreground">Gulir untuk menjelajah</span>
            <div className="h-8 w-5 rounded-full border-2 border-muted-foreground p-1">
              <div className="h-2 w-1.5 rounded-full bg-muted-foreground animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
