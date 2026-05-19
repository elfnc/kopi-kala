"use client";

import { useState, useEffect } from "react";
import { Menu, X, Coffee } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Menu", href: "#menu" },
    { name: "About Us", href: "#about" },
    { name: "Reservation", href: "#reservations" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ["menu", "about", "reservations"];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            return;
          }
        }
      }
      if (window.scrollY < 100) {
        setActiveSection("");
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-1/2 -translate-x-1/2 z-50 bg-[#1E1B18]/70 backdrop-blur-lg border border-white/10 rounded-full transition-all duration-500 ${
          isScrolled
            ? "top-3 w-[calc(100%-2rem)] max-w-[1100px] shadow-[0_12px_32px_rgba(0,0,0,0.35)] py-2.5 px-6"
            : "top-6 w-[calc(100%-4rem)] max-w-container-max shadow-[0_4px_20px_rgba(0,0,0,0.15)] py-3.5 px-8"
        }`}
      >
        <div className="flex justify-between items-center w-full">
          {/* Logo */}
          <a
            className="font-headline-sm text-headline-sm font-extrabold text-[#FF8100] hover:scale-105 transition-transform duration-200 flex items-center gap-2"
            href="#"
          >
            <Coffee className="w-6 h-6 text-[#FF8100] animate-pulse" />
            <span>Kopi Kala</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-lg">
            {navLinks.map((link) => {
              const id = link.href.substring(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={link.name}
                  className={`font-headline-sm text-[16px] font-bold transition-colors duration-300 relative group ${
                    isActive ? "text-[#FF8100]" : "text-white/80 hover:text-[#FF8100]"
                  }`}
                  href={link.href}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-[-4px] left-0 h-[2px] bg-[#FF8100] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <button
            onClick={() => {
              const el = document.getElementById("menu");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="hidden md:inline-flex items-center justify-center px-6 py-2.5 bg-[#FF8100] text-white font-bold text-[14px] rounded-full hover:bg-[#A16207] hover:scale-105 transition-all duration-300 active:scale-95 shadow-[0_8px_24px_rgba(255,129,0,0.35)] cursor-pointer border-none"
          >
            Order Now
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#FF8100] p-2 focus:outline-none border-none bg-transparent cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0.1, duration: 0.5 }}
              className="absolute right-0 top-0 bottom-0 w-[280px] bg-surface-container p-8 flex flex-col gap-8 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mt-2">
                <span className="font-extrabold text-lg text-[#FF8100] flex items-center gap-2">
                  <Coffee className="w-5 h-5 text-[#FF8100]" />
                  Kopi Kala
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-on-surface hover:text-[#FF8100]"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-6 mt-8">
                {navLinks.map((link) => {
                  const id = link.href.substring(1);
                  const isActive = activeSection === id;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`font-bold text-lg transition-colors duration-300 ${
                        isActive ? "text-[#FF8100]" : "text-on-surface hover:text-[#FF8100]"
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                })}
              </nav>

              <button
                onClick={() => {
                  setIsOpen(false);
                  const el = document.getElementById("menu");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-auto w-full py-4 bg-[#FF8100] text-white font-bold text-center rounded-full hover:bg-[#A16207] hover:scale-102 transition-all duration-300 shadow-[0_8px_24px_rgba(255,129,0,0.35)] cursor-pointer"
              >
                Order Now
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
