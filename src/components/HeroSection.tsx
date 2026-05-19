"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Coffee, Star } from "lucide-react";
import TornPaper from "./TornPaper";
import FloatingAsset from "./FloatingAsset";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  // Custom luxury storytelling bezier curve for extremely smooth and premium transitions
  const storyEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <section ref={heroRef} className="relative min-h-[90vh] bg-[#1E1B18] flex items-center pt-32 pb-32 overflow-hidden">
      {/* Cinematic Ambient Background Image & Overlay */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 select-none pointer-events-none">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center opacity-45 filter brightness-[0.7] contrast-[1.05]"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1600')"
          }}
        />
        {/* Soft horizontal shading for left-aligned text readability & bottom fade to seamless transition */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E1B18]/85 via-[#1E1B18]/30 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B18] via-transparent to-transparent z-10 opacity-70" />
      </div>

      {/* Dreamy Breathing Decorative Glowing Orbs (layered over video for subtle color depth) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <motion.div
          animate={{ scale: [1, 1.15, 1], x: [0, 30, 0], y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
          className="absolute top-1/4 left-10 w-72 h-72 bg-[#FF8100]/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], x: [0, -40, 0], y: [0, -25, 0] }}
          transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#A16207]/5 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-container-max mx-auto px-md w-full relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-xl items-center">
        {/* Hero Story Text Content */}
        <div className="space-y-6 text-center lg:text-left z-20">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: storyEase }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E1B18]/60 border border-white/10 shadow-sm backdrop-blur-md"
          >
            <Coffee className="text-[#FF8100] w-4 h-4 animate-pulse" />
            <span className="font-label-sm text-xs text-[#FF8100] uppercase tracking-widest font-bold">
              New Arrival
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: storyEase }}
            className="font-display text-[48px] md:text-[64px] font-extrabold text-white leading-[1.1] tracking-tight"
          >
            Start Your Day with <br />
            <span className="text-[#FF8100] italic font-editorial pr-2">Kopi Kala</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: storyEase }}
            className="font-body text-zinc-300 max-w-[480px] mx-auto lg:mx-0 leading-relaxed text-sm md:text-base tracking-wide"
          >
            Experience the perfect blend of organic tactility and modern flavor. Crafted for the modern palate, served with playful elegance.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: storyEase }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-4"
          >
            <a
              className="px-8 py-4 bg-[#FF8100] text-white font-bold text-sm rounded-full hover:bg-[#A16207] hover:scale-105 transition-all duration-300 shadow-[0_8px_24px_rgba(255,129,0,0.35)] w-full sm:w-auto text-center cursor-pointer"
              href="#menu"
            >
              Explore Menu
            </a>
            <a
              className="px-8 py-4 bg-transparent border border-white text-white font-bold text-sm rounded-full hover:bg-white hover:text-[#1E1B18] hover:scale-105 transition-all duration-300 w-full sm:w-auto text-center cursor-pointer"
              href="#reservations"
            >
              Book a Table
            </a>
          </motion.div>
        </div>

        {/* Hero Interactive Image Column */}
        <div className="relative z-10 h-[450px] md:h-[520px] flex justify-center items-center">
          {/* Dynamic Review Badge — Staggered Horizontal Entry + Dreamy Gentle Float */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: storyEase }}
            className="absolute top-10 right-4 md:right-10 z-30"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="bg-[#1E1B18]/80 border border-white/10 px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2"
            >
              <Star className="text-[#FF8100] w-4 h-4 fill-[#FF8100]" />
              <span className="font-bold text-sm text-white">4.9</span>
              <span className="text-xs text-zinc-400">(2.4k reviews)</span>
            </motion.div>
          </motion.div>

          {/* Dynamic Signature Price Badge — Staggered Horizontal Entry + Dreamy Gentle Float */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: storyEase }}
            className="absolute bottom-16 left-4 z-30"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="bg-[#1E1B18]/80 border border-white/10 px-4 py-3 rounded-2xl shadow-xl flex flex-col gap-1"
            >
              <span className="text-zinc-400 uppercase text-[10px] tracking-wider font-bold">
                Signature Selection
              </span>
              <span className="font-bold text-lg text-[#FF8100]">IDR 35.000</span>
            </motion.div>
          </motion.div>

          {/* Main Splashing Glass Coffee — Grand Scale and Rise Entrance + Infinite Flowing Float */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3, y: 30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: storyEase }}
            className="w-auto h-full flex justify-center items-center drop-shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            >
              <img
                alt="Splashing Coffee Signature"
                className="h-full w-auto object-contain max-h-[420px] md:max-h-[480px]"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgkpOxTouLTFpQ5e21pDe53AQsEJOwr3DSgM5o0VSnmV3g_3FJJsRu1Q4BNeiCXHAO2xQI3HPV_D8r6-z9x2ggQzKO2Zu5jvzTW-XutodORNfvhRhKSFY6STx7f6CVz5Ry3VzkLudOZamLxu6tTb0Sihe4LSJnGNbZSF1bLa_Zo9ecUfSmCtyQoyzvxjqWUyuBkWr5VBsOdCYs2X5_uFGHEE2YDzTpzc6wnOGSr5ej6ivzrkgKgdL9DH6Fizpbm8JCuPiyLRtxz9s"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Torn Paper Transition to Menu */}
      <TornPaper fillColor="fill-white" position="bottom" isReversed={true} />
    </section>
  );
}
