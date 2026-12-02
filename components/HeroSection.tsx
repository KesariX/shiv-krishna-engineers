"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Play video if autoplay is blocked
    const playVideo = async () => {
      try {
        if (videoRef.current) {
          await videoRef.current.play();
        }
      } catch (err) {
        // Autoplay was prevented
      }
    };
    playVideo();

    // Pause video when tab is hidden or prefers-reduced-motion
    const handleVisibility = () => {
      if (document.hidden) {
        videoRef.current?.pause();
      } else {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!prefersReducedMotion) {
          videoRef.current?.play().catch(() => {});
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
       videoRef.current?.pause();
    }

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    },
  };

  return (
    <section className="grain relative w-full h-[100svh] min-h-[680px] flex flex-col justify-center overflow-hidden bg-deep">
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          poster="/images/hero-poster.jpg"
          className="w-full h-full object-cover"
        >
          <source media="(max-width: 768px)" src="/videos/shiv%20krishna%20engineer-hero%20section.mp4" type="video/mp4" />
          <source src="/videos/shiv%20krishna%20engineer-hero%20section.mp4" type="video/mp4" />
        </video>

        {/* Lighter Left-to-Right Gradient Overlay */}
        <div 
          className="absolute inset-0"
          style={{ background: "linear-gradient(100deg, rgba(7,18,13,0.82) 0%, rgba(7,18,13,0.45) 45%, rgba(7,18,13,0.15) 100%)" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-deep/90 to-transparent" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 lg:px-12 flex-1 flex flex-col justify-center">
        <motion.div 
          className="max-w-[820px] pt-20"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >

          {/* Headline */}
          <motion.h1 variants={itemVariants} className="!text-white font-bold leading-[0.98] tracking-[-0.045em] mb-8 flex flex-col" style={{ fontSize: "clamp(46px, 7vw, 104px)" }}>
            <span className="block">Erection.</span>
            <span className="block">Commissioning.</span>
            <span className="accent-serif block text-brand-bright text-[1.08em] leading-[1.02] tracking-[-0.02em]">Uptime.</span>
          </motion.h1>

          {/* Paragraph */}
          <motion.div variants={itemVariants} className="mb-10">
            <p className="text-white/75 text-[18px] md:text-[20px] leading-[1.6] max-w-[540px]">
              Mechanical contracting for pharma, chemical, power and cement plants across Gujarat.
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-2">
            <Button href="/contact" variant="accent" size="lg" className="w-full sm:w-auto" magnetic>
              Start a project
            </Button>
            <Button href="/services" variant="glass" size="lg" className="w-full sm:w-auto" magnetic>
              Explore services
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Strip */}
      <motion.div 
        className="relative z-10 w-full max-w-[1600px] mx-auto px-6 lg:px-12 pb-10"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <div className="border-t border-white/15 pt-7">
          <div className="grid grid-cols-3 gap-4 lg:gap-12">
            <div className="flex flex-col">
              <span className="tabular text-white font-semibold text-[28px] sm:text-[40px] leading-none tracking-[-0.04em]">190+</span>
              <span className="font-mono text-white/55 text-[11px] sm:text-[12px] uppercase tracking-[0.16em] leading-tight mt-3">Skilled workforce</span>
            </div>
            <div className="flex flex-col">
              <span className="tabular text-white font-semibold text-[28px] sm:text-[40px] leading-none tracking-[-0.04em]">4</span>
              <span className="font-mono text-white/55 text-[11px] sm:text-[12px] uppercase tracking-[0.16em] leading-tight mt-3">Specialist divisions</span>
            </div>
            <div className="flex flex-col">
              <span className="tabular text-white font-semibold text-[28px] sm:text-[40px] leading-none tracking-[-0.04em]">9</span>
              <span className="font-mono text-white/55 text-[11px] sm:text-[12px] uppercase tracking-[0.16em] leading-tight mt-3">Core services</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
