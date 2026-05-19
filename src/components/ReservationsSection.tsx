"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import ReservationForm from "./ReservationForm";
import FloatingAsset from "./FloatingAsset";

export default function ReservationsSection() {
  const resRef = useRef<HTMLElement>(null);
  
  // Custom luxury storytelling bezier curve for extremely smooth and premium transitions
  const storyEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <section
      ref={resRef}
      className="relative bg-white pt-24 pb-32 z-30 text-[#1E1B18] overflow-hidden"
      id="reservations"
    >
      {/* Scroll-Triggered Parallax Elements using FloatingAsset */}
      <FloatingAsset
        className="top-12 left-6 w-24 h-24 opacity-90 hidden md:block"
        startY={50}
        endY={-50}
        startRotate={0}
        endRotate={45}
        triggerRef={resRef}
      >
        {/* Playful organic Coffee Steam Waves — Glowing vertical gradients */}
        <svg viewBox="0 0 100 100" className="w-20 h-20 filter drop-shadow-md">
          <defs>
            <linearGradient id="steamGrad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#FF8100" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FF8100" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M30,80 Q45,60 30,40 T30,10" fill="none" stroke="url(#steamGrad)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M50,80 Q65,60 50,40 T50,10" fill="none" stroke="url(#steamGrad)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M70,80 Q85,60 70,40 T70,10" fill="none" stroke="url(#steamGrad)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </FloatingAsset>

      <FloatingAsset
        className="bottom-16 right-10 w-24 h-24 opacity-90 hidden md:block"
        startY={-60}
        endY={60}
        startRotate={0}
        endRotate={-90}
        triggerRef={resRef}
      >
        {/* Playful organic hospitality leaf — Styled Jade leaf with detailed stem */}
        <svg viewBox="0 0 100 100" className="w-24 h-24 filter drop-shadow-sm">
          <defs>
            <linearGradient id="hospGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path d="M50,85 C25,70 15,40 45,15 C50,10 50,10 55,15 C85,40 75,70 50,85 Z" fill="url(#hospGrad)" stroke="#10B981" strokeWidth="2" opacity="0.6" />
          <path d="M50,85 C50,60 50,40 50,15" fill="none" stroke="#10B981" strokeWidth="1.5" opacity="0.4" />
        </svg>
      </FloatingAsset>

      <div className="max-w-container-max mx-auto px-md grid grid-cols-1 lg:grid-cols-2 gap-12 items-center [perspective:1200px]">
        {/* Interactive Form Component — Elegant 3D Book Page Unfolding from Left */}
        <motion.div
          initial={{ opacity: 0, rotateY: -15, x: -60 }}
          whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: storyEase }}
          className="w-full origin-left"
        >
          <ReservationForm />
        </motion.div>

        {/* Collage Panel — Elegant 3D Book Page Unfolding from Right (Google Maps) */}
        <motion.div
          initial={{ opacity: 0, rotateY: 15, x: 60 }}
          whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.7, ease: storyEase }}
          className="relative w-full h-[320px] md:h-[480px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white origin-right bg-zinc-100"
        >
          <iframe
            title="Kopi Kala Google Maps Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2736717524976!2d106.81180297593678!3d-6.2275604609876295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f150242287c7%3A0xcaf1ef706c6bd7d9!2sSudirman%20Central%20Business%20District!5e0!3m2!1sen!2sid!4v1716124578912!5m2!1sen!2sid"
            className="w-full h-full border-none"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>

          {/* Glassmorphic Map Floating Info Card */}
          <div className="absolute bottom-4 left-4 right-4 bg-[#1E1B18]/90 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-xl flex items-center justify-between gap-4">
            <div>
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-[#FF8100]">Kopi Kala Space</h4>
              <p className="font-body text-[11px] text-zinc-300 mt-1">Sudirman Central Business District, Jakarta Selatan</p>
            </div>
            <a 
              href="https://maps.app.goo.gl/Sudirman" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#FF8100] hover:bg-[#A16207] text-white font-bold text-[10px] uppercase tracking-wider rounded-xl transition-all duration-300 hover:scale-105 whitespace-nowrap shadow-md cursor-pointer border-none"
            >
              Open Maps
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
