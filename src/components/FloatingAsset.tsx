"use client";

import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface FloatingAssetProps {
  children: ReactNode;
  className?: string;
  startY?: number | string;
  endY?: number | string;
  startRotate?: number;
  endRotate?: number;
  triggerRef?: React.RefObject<HTMLElement | null>;
}

export default function FloatingAsset({
  children,
  className = "",
  startY = 50,
  endY = -150,
  startRotate = 0,
  endRotate = 360,
  triggerRef,
}: FloatingAssetProps) {
  const assetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register GSAP ScrollTrigger plugin on client-side
    gsap.registerPlugin(ScrollTrigger);

    const el = assetRef.current;
    if (!el) return;

    // Use triggerRef if provided, otherwise fallback to the element itself
    const triggerEl = triggerRef?.current || el;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          y: startY,
          rotate: startRotate,
        },
        {
          y: endY,
          rotate: endRotate,
          ease: "none",
          scrollTrigger: {
            trigger: triggerEl,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2, // Smooth scrubbing
          },
        }
      );
    }, el);

    return () => {
      ctx.revert(); // GSAP Context revert cleans up all timelines and ScrollTriggers
    };
  }, [startY, endY, startRotate, endRotate, triggerRef]);

  return (
    <div ref={assetRef} className={`absolute pointer-events-none select-none z-10 ${className}`}>
      {children}
    </div>
  );
}
