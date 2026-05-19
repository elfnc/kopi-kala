"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TornPaper from "./TornPaper";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const col3Ref = useRef<HTMLDivElement>(null);
  
  // Custom luxury storytelling bezier curve for extremely smooth and premium transitions
  const storyEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Column 1 moves UP slowly
      if (col1Ref.current) {
        gsap.fromTo(
          col1Ref.current,
          { y: 60 },
          {
            y: -60,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      // Column 2 moves DOWN slowly
      if (col2Ref.current) {
        gsap.fromTo(
          col2Ref.current,
          { y: -60 },
          {
            y: 60,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }

      // Column 3 moves UP slowly
      if (col3Ref.current) {
        gsap.fromTo(
          col3Ref.current,
          { y: 40 },
          {
            y: -40,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const column1 = [
    {
      url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
      title: "Artisanal Pouring",
      desc: "Perfect extraction",
    },
    {
      url: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80",
      title: "Roasted Excellence",
      desc: "Ethical beans",
    },
  ];

  const column2 = [
    {
      url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
      title: "Warm Oasis",
      desc: "Tactile spaces",
    },
    {
      url: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=600&q=80",
      title: "Slow Brewing",
      desc: "Careful timing",
    },
  ];

  const column3 = [
    {
      url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
      title: "Pausing Moments",
      desc: "Mindful taste",
    },
    {
      url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80",
      title: "Artisanal Pastries",
      desc: "Daily fresh bakes",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#1E1B18] pt-32 pb-36 overflow-hidden z-25 text-white"
      id="gallery"
    >
      <div className="max-w-container-max mx-auto px-md relative z-10">
        {/* Title Header — Smooth Narrative Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: storyEase }}
          className="text-center mb-24 space-y-4"
        >
          <span className="font-display text-[14px] font-extrabold uppercase tracking-widest text-[#FF8100]">
            Visual Journal
          </span>
          <h2 className="font-display text-[36px] md:text-[48px] font-extrabold leading-tight tracking-tight">
            Moments at <span className="font-editorial italic text-[#FF8100]">Galeri Kala</span>
          </h2>
          <p className="font-body text-zinc-400 max-w-[540px] mx-auto text-sm md:text-base leading-relaxed">
            Take a visual tour through our organic tactility, detailed craftsmanship, and warm neighborhood vibe.
          </p>
        </motion.div>

        {/* 3-Column Parallax Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-8 min-h-[800px] items-start">
          {/* Column 1 */}
          <div ref={col1Ref} className="space-y-8 flex flex-col">
            {column1.map((item, idx) => (
              <div
                key={idx}
                className="relative aspect-[3/4] md:aspect-[4/5] rounded-3xl overflow-hidden group shadow-2xl border border-white/5 cursor-pointer"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-8">
                  <h4 className="font-display text-lg font-bold text-white mb-1">
                    {item.title}
                  </h4>
                  <p className="font-body text-xs text-zinc-300">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Column 2 */}
          <div ref={col2Ref} className="space-y-8 flex flex-col md:mt-16">
            {column2.map((item, idx) => (
              <div
                key={idx}
                className="relative aspect-[3/4] md:aspect-[4/5] rounded-3xl overflow-hidden group shadow-2xl border border-white/5 cursor-pointer"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-8">
                  <h4 className="font-display text-lg font-bold text-white mb-1">
                    {item.title}
                  </h4>
                  <p className="font-body text-xs text-zinc-300">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Column 3 */}
          <div ref={col3Ref} className="space-y-8 flex flex-col">
            {column3.map((item, idx) => (
              <div
                key={idx}
                className="relative aspect-[3/4] md:aspect-[4/5] rounded-3xl overflow-hidden group shadow-2xl border border-white/5 cursor-pointer"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6 md:p-8">
                  <h4 className="font-display text-lg font-bold text-white mb-1">
                    {item.title}
                  </h4>
                  <p className="font-body text-xs text-zinc-300">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Torn paper boundary at the bottom */}
      <TornPaper fillColor="fill-white" position="bottom" isReversed={true} />
    </section>
  );
}
