"use client";

import { Coffee, ArrowUp } from "lucide-react";
import TornPaper from "./TornPaper";

export default function FooterSection() {
  return (
    <footer className="w-full relative bg-[#1E1B18] mt-12 pt-12 pb-6">
      <div className="max-w-container-max mx-auto px-md">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pb-8 border-b border-white/10">

          {/* Info & Socials Column — Diberi ruang col-span-2 di layar besar agar teks menyebar mendatar */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-2 space-y-5">
            <div className="font-headline-sm text-[22px] font-extrabold text-white flex items-center gap-2">
              <Coffee className="w-6 h-6 text-[#FF8100]" />
              <span>Kopi Kala</span>
            </div>
            {/* Normal typography flow without early vertical wrapping */}
            <p className="font-body text-zinc-400 text-sm md:text-base leading-relaxed max-w-none">
              Crafted for the modern palate. Bringing organic tactility and rich signature coffee experiences to your daily ritual.
            </p>
            {/* Connected Socials */}
            <div className="flex gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#FF8100] hover:text-white flex items-center justify-center text-zinc-400 transition-all duration-300 hover:scale-110 border border-white/5 cursor-pointer"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#FF8100] hover:text-white flex items-center justify-center text-zinc-400 transition-all duration-300 hover:scale-110 border border-white/5 cursor-pointer"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://wa.me/628123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#FF8100] hover:text-white flex items-center justify-center text-zinc-400 transition-all duration-300 hover:scale-110 border border-white/5 cursor-pointer"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Menu Column */}
          <div className="col-span-1">
            <h4 className="font-label-sm text-xs font-bold text-white uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-3">
              <li>
                <a className="font-body text-sm text-zinc-400 hover:text-[#FF8100] transition-colors duration-300" href="#">
                  Home
                </a>
              </li>
              <li>
                <a className="font-body text-sm text-zinc-400 hover:text-[#FF8100] transition-colors duration-300" href="#menu">
                  Menu
                </a>
              </li>
              <li>
                <a className="font-body text-sm text-zinc-400 hover:text-[#FF8100] transition-colors duration-300" href="#about">
                  About Us
                </a>
              </li>
              <li>
                <a className="font-body text-sm text-zinc-400 hover:text-[#FF8100] transition-colors duration-300" href="#reservations">
                  Reservation
                </a>
              </li>
            </ul>
          </div>

          {/* Links Column */}
          <div className="col-span-1">
            <h4 className="font-label-sm text-xs font-bold text-white uppercase tracking-wider mb-4">
              Links
            </h4>
            <ul className="space-y-3">
              <li>
                <a className="font-body text-sm text-zinc-400 hover:text-[#FF8100] transition-colors duration-300" href="#">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a className="font-body text-sm text-zinc-400 hover:text-[#FF8100] transition-colors duration-300" href="#">
                  Terms of Service
                </a>
              </li>
              <li>
                <a className="font-body text-sm text-zinc-400 hover:text-[#FF8100] transition-colors duration-300" href="#reservations">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Back to Top Column */}
          <div className="col-span-1 flex flex-col items-start sm:items-end justify-start">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#3C3835] text-white rounded-full hover:bg-[#FF8100] hover:scale-105 transition-all duration-300 shadow-sm border border-white/10 group cursor-pointer"
            >
              <span className="font-bold text-xs">Back to Top</span>
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Copyright Subfooter */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-400">
          <div>
            © 2026 Kopi Kala. Crafted for the modern palate. All rights reserved.
          </div>
          <div className="flex gap-4">
            <a href="#menu" className="hover:text-[#FF8100] transition-colors">Menu</a>
            <a href="#about" className="hover:text-[#FF8100] transition-colors">About Story</a>
            <a href="#reservations" className="hover:text-[#FF8100] transition-colors">Reservations</a>
          </div>
        </div>
      </div>
    </footer>
  );
}