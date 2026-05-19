"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import TornPaper from "./TornPaper";
import FloatingAsset from "./FloatingAsset";

export default function AboutSection() {
  const aboutRef = useRef<HTMLElement>(null);
  
  // Custom luxury storytelling bezier curve for extremely smooth and premium transitions
  const storyEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <section
      ref={aboutRef}
      className="relative bg-[#FFF0D4] pt-24 pb-32 z-20 text-[#1E1B18]"
      id="about"
    >
      {/* Scroll-Triggered Parallax Elements using FloatingAsset */}
      <FloatingAsset
        className="top-24 right-10 w-24 h-24 opacity-90 hidden md:block"
        startY={120}
        endY={-80}
        startRotate={0}
        endRotate={270}
        triggerRef={aboutRef}
      >
        {/* Playful organic Roasted Coffee Bean — High-fidelity gold gradients */}
        <svg viewBox="0 0 120 120" className="w-24 h-24 filter drop-shadow-2xl">
          <defs>
            <linearGradient id="beanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="40%" stopColor="#78350F" />
              <stop offset="100%" stopColor="#451A03" />
            </linearGradient>
            <linearGradient id="goldGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#FBBF24" />
            </linearGradient>
          </defs>
          <path d="M60,10 C25,10 15,35 15,60 C15,85 25,110 60,110 C95,110 105,85 105,60 C105,35 95,10 60,10 Z" fill="url(#beanGrad)" stroke="#F59E0B" strokeWidth="1.5" />
          <path d="M60,10 C50,30 45,45 60,60 C75,75 70,90 60,110" fill="none" stroke="url(#goldGrad)" strokeWidth="3" strokeLinecap="round" />
          <path d="M60,10 C50,30 45,45 60,60 C75,75 70,90 60,110" fill="none" stroke="#451A03" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
          <text x="60" y="52" dominantBaseline="middle" textAnchor="middle" fill="#FBBF24" fontSize="7" fontWeight="900" letterSpacing="2" className="font-display uppercase opacity-85">Aromatic</text>
          <text x="60" y="68" dominantBaseline="middle" textAnchor="middle" fill="#FFF" fontSize="6" fontWeight="700" letterSpacing="1.5" className="font-display uppercase opacity-75">Kopi Kala</text>
        </svg>
      </FloatingAsset>

      <FloatingAsset
        className="bottom-12 left-10 w-24 h-24 opacity-90 hidden md:block"
        startY={-80}
        endY={120}
        startRotate={0}
        endRotate={-180}
        triggerRef={aboutRef}
      >
        {/* Playful organic Retro Starburst — Luxury Glassmorphic Glow */}
        <svg viewBox="0 0 100 100" className="w-20 h-20 filter drop-shadow-lg">
          <defs>
            <radialGradient id="starGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF8100" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FF8100" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="45" fill="url(#starGrad)" />
          <path d="M50,5 C50,38 62,50 95,50 C62,50 50,62 50,95 C50,62 38,50 5,50 C38,50 50,38 50,5 Z" fill="#FF8100" fillOpacity="0.15" stroke="#FF8100" strokeWidth="2" />
          <path d="M50,20 C50,42 58,50 80,50 C58,50 50,58 50,80 C50,58 42,50 20,50 C42,50 50,42 50,20 Z" fill="#FBBF24" fillOpacity="0.25" stroke="#FBBF24" strokeWidth="1" />
          <circle cx="50" cy="50" r="3" fill="#FFFFFF" />
        </svg>
      </FloatingAsset>

      <div className="max-w-container-max mx-auto px-md grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Arch Masked Image Column — Elegant Postcard Sweep from Left */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: -50, rotate: -3 }}
          whileInView={{ opacity: 1, scale: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.6, ease: storyEase }}
          className="relative w-full max-w-[480px] lg:max-w-[540px] mx-auto lg:mx-0"
        >
          <div className="absolute inset-0 bg-[#FF8100]/20 rounded-t-full translate-x-4 translate-y-4" />
          <div className="relative w-full aspect-[4/5] rounded-t-full overflow-hidden shadow-2xl border-4 border-white">
            <img
              alt="Barista pouring delicious artisan coffee"
              className="w-full h-full object-cover rounded-t-full hover:scale-102 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuUYb6jTZrwgY6MCOMJRDpnMiqLkhGbPvAFyD6aOD5NoLkLFetakeQJ9CmB15oJlgGmvseQ16sYzEIWWAtVcTADuX_V4Av7J28IRXiGzXN4asZlwbmgz7PA3QhjAP3jarRyOyroEgabHAYWE29j17JyfCzDyi4N5z5FLqDNeReWaCyH8ssKQY-AhpCWhRT0mOhnpUQUT3OcPpDg5E0WcOW0Pnwg3HOrN_opjYHRJCGEkPTlXXFh0hYuNadY-Mx3d6ideJPlfMeu48"
              loading="lazy"
              decoding="async"
            />
          </div>
        </motion.div>

        {/* Editorial Content Column */}
        <div className="space-y-6 text-center lg:text-left">
          <motion.h2
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, ease: storyEase }}
            className="font-display text-[32px] md:text-[40px] font-extrabold text-[#FF8100] leading-tight tracking-tight"
          >
            The <span className="font-editorial italic text-[#A16207]">Kopi Kala</span> Story
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, delay: 0.1, ease: storyEase }}
            className="font-body text-[#707070] leading-relaxed text-sm md:text-base text-justify"
          >
            Born from a passion for authentic flavors and modern design, Kopi Kala is more than just a cafe—it is a sensory experience. We believe that every cup tells a story, from the ethically sourced beans to the careful hands of our expert baristas.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, delay: 0.2, ease: storyEase }}
            className="font-body text-[#707070] leading-relaxed text-sm md:text-base text-justify"
          >
            Our space is designed to be an oasis of organic tactility in a fast-paced digital world. Whether you are here for a quick morning espresso or a lingering afternoon with our artisanal bites, we invite you to pause, taste, and connect.
          </motion.p>

          {/* Styled Address Details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, delay: 0.3, ease: storyEase }}
            className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-[#FF8100]/10 flex items-center justify-center flex-shrink-0 shadow-inner">
              <MapPin className="w-6 h-6 text-[#FF8100]" />
            </div>
            <div className="text-center lg:text-left">
              <h4 className="font-bold text-[#1E1B18] text-sm">Find us in the heart of the city</h4>
              <p className="text-xs text-[#707070] mt-0.5">Sudirman Block C3, Jakarta Selatan</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Torn Paper to Gallery Section */}
      <TornPaper fillColor="fill-[#1E1B18]" position="bottom" isReversed={true} />
    </section>
  );
}
