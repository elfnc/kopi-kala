"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import ReservationsSection from "@/components/ReservationsSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <div className="bg-[#1E1B18] text-white antialiased overflow-x-hidden selection:bg-[#FF8100] selection:text-white">
      {/* Top Floating Navbar */}
      <Navbar />

      <main>
        {/* Section Components */}
        <HeroSection />
        <MenuSection />
        <AboutSection />
        <GallerySection />
        <ReservationsSection />
      </main>

      {/* Footer Component */}
      <FooterSection />
    </div>
  );
}
