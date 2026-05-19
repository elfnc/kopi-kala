"use client";

import { useState, useRef } from "react";
import { Star, Plus, Leaf } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import TornPaper from "./TornPaper";
import FloatingAsset from "./FloatingAsset";
import { span } from "framer-motion/client";

const DISHES_DATA = [
  {
    id: 1,
    name: "Rustic Coffee",
    category: "drink",
    description: "Our signature house blend, slow-roasted for a deep, complex flavor profile.",
    price: "IDR 18.000",
    rating: 4.8,
    reviews: "2.4k",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgkpOxTouLTFpQ5e21pDe53AQsEJOwr3DSgM5o0VSnmV3g_3FJJsRu1Q4BNeiCXHAO2xQI3HPV_D8r6-z9x2ggQzKO2Zu5jvzTW-XutodORNfvhRhKSFY6STx7f6CVz5Ry3VzkLudOZamLxu6tTb0Sihe4LSJnGNbZSF1bLa_Zo9ecUfSmCtyQoyzvxjqWUyuBkWr5VBsOdCYs2X5_uFGHEE2YDzTpzc6wnOGSr5ej6ivzrkgKgdL9DH6Fizpbm8JCuPiyLRtxz9s",
  },
  {
    id: 2,
    name: "Fig & Prosciutto",
    category: "food",
    description: "Artisanal ciabatta loaded with fresh figs, premium prosciutto, and peppery arugula.",
    price: "IDR 45.000",
    rating: 4.9,
    reviews: "1.8k",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAuUYb6jTZrwgY6MCOMJRDpnMiqLkhGbPvAFyD6aOD5NoLkLFetakeQJ9CmB15oJlgGmvseQ16sYzEIWWAtVcTADuX_V4Av7J28IRXiGzXN4asZlwbmgz7PA3QhjAP3jarRyOyroEgabHAYWE29j17JyfCzDyi4N5z5FLqDNeReWaCyH8ssKQY-AhpCWhRT0mOhnpUQUT3OcPpDg5E0WcOW0Pnwg3HOrN_opjYHRJCGEkPTlXXFh0hYuNadY-Mx3d6ideJPlfMeu48",
  },
  {
    id: 3,
    name: "Amber Cold Brew",
    category: "drink",
    description: "Steeped for 18 hours for an incredibly smooth, low-acidity finish.",
    price: "IDR 25.000",
    rating: 4.7,
    reviews: "950",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgkpOxTouLTFpQ5e21pDe53AQsEJOwr3DSgM5o0VSnmV3g_3FJJsRu1Q4BNeiCXHAO2xQI3HPV_D8r6-z9x2ggQzKO2Zu5jvzTW-XutodORNfvhRhKSFY6STx7f6CVz5Ry3VzkLudOZamLxu6tTb0Sihe4LSJnGNbZSF1bLa_Zo9ecUfSmCtyQoyzvxjqWUyuBkWr5VBsOdCYs2X5_uFGHEE2YDzTpzc6wnOGSr5ej6ivzrkgKgdL9DH6Fizpbm8JCuPiyLRtxz9s",
  },
  {
    id: 4,
    name: "Avocado Sourdough",
    category: "food",
    description: "Toasted sourdough topped with organic smashed avocado, cherry tomatoes, and microgreens.",
    price: "IDR 38.000",
    rating: 4.8,
    reviews: "1.2k",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAuUYb6jTZrwgY6MCOMJRDpnMiqLkhGbPvAFyD6aOD5NoLkLFetakeQJ9CmB15oJlgGmvseQ16sYzEIWWAtVcTADuX_V4Av7J28IRXiGzXN4asZlwbmgz7PA3QhjAP3jarRyOyroEgabHAYWE29j17JyfCzDyi4N5z5FLqDNeReWaCyH8ssKQY-AhpCWhRT0mOhnpUQUT3OcPpDg5E0WcOW0Pnwg3HOrN_opjYHRJCGEkPTlXXFh0hYuNadY-Mx3d6ideJPlfMeu48",
  },
  {
    id: 5,
    name: "Croissant Caramel",
    category: "snacks",
    description: "Flaky, butter croissant served warm with house-made salted caramel sauce.",
    price: "IDR 28.000",
    rating: 4.9,
    reviews: "3.1k",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAuUYb6jTZrwgY6MCOMJRDpnMiqLkhGbPvAFyD6aOD5NoLkLFetakeQJ9CmB15oJlgGmvseQ16sYzEIWWAtVcTADuX_V4Av7J28IRXiGzXN4asZlwbmgz7PA3QhjAP3jarRyOyroEgabHAYWE29j17JyfCzDyi4N5z5FLqDNeReWaCyH8ssKQY-AhpCWhRT0mOhnpUQUT3OcPpDg5E0WcOW0Pnwg3HOrN_opjYHRJCGEkPTlXXFh0hYuNadY-Mx3d6ideJPlfMeu48",
  },
  {
    id: 6,
    name: "Choco Lava Melt",
    category: "snacks",
    description: "Decadent dark chocolate lava cake with a liquid center, served with fresh mint leaf.",
    price: "IDR 32.000",
    rating: 4.9,
    reviews: "2.8k",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAuUYb6jTZrwgY6MCOMJRDpnMiqLkhGbPvAFyD6aOD5NoLkLFetakeQJ9CmB15oJlgGmvseQ16sYzEIWWAtVcTADuX_V4Av7J28IRXiGzXN4asZlwbmgz7PA3QhjAP3jarRyOyroEgabHAYWE29j17JyfCzDyi4N5z5FLqDNeReWaCyH8ssKQY-AhpCWhRT0mOhnpUQUT3OcPpDg5E0WcOW0Pnwg3HOrN_opjYHRJCGEkPTlXXFh0hYuNadY-Mx3d6ideJPlfMeu48",
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const storyEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

const cardVariants = {
  hidden: { opacity: 0, y: 60, x: -15, rotate: -1.5 },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    rotate: 0,
    transition: { duration: 1.4, ease: storyEase }
  }
};

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const menuRef = useRef<HTMLElement>(null);

  const categories = [
    { id: "all", label: "All Menu" },
    { id: "food", label: "Food" },
    { id: "drink", label: "Drink" },
    { id: "snacks", label: "Snacks" },
  ];

  const filteredDishes = selectedCategory === "all"
    ? DISHES_DATA
    : DISHES_DATA.filter((dish) => dish.category === selectedCategory);

  return (
    <section
      ref={menuRef}
      className="relative bg-white pt-24 pb-32 z-10 text-[#1E1B18]"
      id="menu"
    >
      {/* Scroll-Triggered Parallax Elements using FloatingAsset */}
      <FloatingAsset
        className="top-20 -left-12 w-36 h-36 opacity-90 hidden md:block"
        startY={100}
        endY={-120}
        startRotate={0}
        endRotate={180}
        triggerRef={menuRef}
      >
        {/* Playful organic Roasted Espresso Splash — Premium amber gradients */}
        <svg viewBox="0 0 120 120" className="w-32 h-32 filter drop-shadow-2xl">
          <defs>
            <linearGradient id="splashGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF8100" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#A16207" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="45" fill="none" stroke="#FF8100" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.3" />
          <circle cx="60" cy="60" r="30" fill="none" stroke="#A16207" strokeWidth="1" opacity="0.4" />
          <path d="M60,15 C85,15 105,35 105,60 C105,85 85,105 60,105 C35,105 15,85 15,60 C15,35 35,15 60,15 Z" fill="url(#splashGrad)" stroke="#FF8100" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
          <path d="M60,45 C50,45 47,52 47,60 C47,68 50,75 60,75 C70,75 73,68 73,60 C73,52 70,45 60,45 Z" fill="none" stroke="#FF8100" strokeWidth="1.5" opacity="0.5" />
          <path d="M60,45 C56,52 54,58 60,60 C66,62 64,68 60,75" fill="none" stroke="#FF8100" strokeWidth="1.5" opacity="0.5" />
          <text x="60" y="32" dominantBaseline="middle" textAnchor="middle" fill="#FF8100" fontSize="6.5" fontWeight="900" letterSpacing="3" className="font-display uppercase">EST. 2026</text>
          <text x="60" y="88" dominantBaseline="middle" textAnchor="middle" fill="#A16207" fontSize="5.5" fontWeight="800" letterSpacing="2" className="font-display uppercase">ESPRESSO</text>
        </svg>
      </FloatingAsset>

      <FloatingAsset
        className="bottom-40 right-4 w-28 h-28 opacity-90 hidden md:block"
        startY={-50}
        endY={150}
        startRotate={0}
        endRotate={-90}
        triggerRef={menuRef}
      >
        {/* Playful organic Sage Mint Leaf — Intricate internal veins */}
        <svg viewBox="0 0 100 100" className="w-24 h-24 filter drop-shadow-md">
          <defs>
            <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#047857" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <g transform="translate(10, 10)">
            <path d="M40,75 C15,60 10,35 35,15 C40,10 40,10 45,15 C70,35 65,60 40,75 Z" fill="url(#leafGrad)" stroke="#10B981" strokeWidth="2" />
            <path d="M40,75 C40,50 40,30 40,15" fill="none" stroke="#10B981" strokeWidth="1.5" opacity="0.4" />
            <path d="M40,55 C32,47 28,43 24,43" fill="none" stroke="#10B981" strokeWidth="1.2" opacity="0.3" />
            <path d="M40,43 C48,35 52,31 56,31" fill="none" stroke="#10B981" strokeWidth="1.2" opacity="0.3" />
            <path d="M40,31 C32,23 28,19 24,19" fill="none" stroke="#10B981" strokeWidth="1.2" opacity="0.3" />
          </g>
        </svg>
      </FloatingAsset>

      <FloatingAsset
        className="bottom-16 left-6 w-24 h-24 opacity-85 hidden md:block"
        startY={100}
        endY={-100}
        startRotate={0}
        endRotate={120}
        triggerRef={menuRef}
      >
        {/* Playful organic Wheat Grain for bakeries — Styled golden ears */}
        <svg viewBox="0 0 100 100" className="w-20 h-20 filter drop-shadow-md">
          <defs>
            <linearGradient id="wheatGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D97706" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path d="M50,85 L50,15" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
          <path d="M50,70 Q35,62 50,55" fill="url(#wheatGrad)" stroke="#D97706" strokeWidth="1.5" opacity="0.6" />
          <path d="M50,55 Q35,47 50,40" fill="url(#wheatGrad)" stroke="#D97706" strokeWidth="1.5" opacity="0.6" />
          <path d="M50,40 Q35,32 50,25" fill="url(#wheatGrad)" stroke="#D97706" strokeWidth="1.5" opacity="0.6" />
          <path d="M50,62 Q65,54 50,47" fill="url(#wheatGrad)" stroke="#D97706" strokeWidth="1.5" opacity="0.6" />
          <path d="M50,47 Q65,39 50,32" fill="url(#wheatGrad)" stroke="#D97706" strokeWidth="1.5" opacity="0.6" />
          <path d="M50,32 Q65,24 50,17" fill="url(#wheatGrad)" stroke="#D97706" strokeWidth="1.5" opacity="0.6" />
        </svg>
      </FloatingAsset>

      <div className="max-w-container-max mx-auto px-md relative z-10">
        {/* Menu Title Header — Smooth Narrative Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: storyEase }}
          className="text-center mb-12 space-y-4"
        >
          <h2 className="font-display text-[32px] md:text-[40px] font-extrabold text-[#1E1B18] mb-2 tracking-tight">
            Our <span className="font-editorial italic text-[#FF8100]">Signature</span> Selection
          </h2>
          <p className="font-body text-[#707070] max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Discover our curated menu of handcrafted beverages and artisanal bites, prepared with passion and precision.
          </p>
        </motion.div>

        {/* Category Filter Chips — Smooth Cascade */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.15, ease: storyEase }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2.5 rounded-full font-bold text-xs transition-all duration-300 cursor-pointer ${selectedCategory === category.id
                  ? "bg-[#FF8100] text-white shadow-md scale-105"
                  : "bg-white border border-[#E5E7EB] text-[#1E1B18] hover:bg-zinc-100 hover:scale-102"
                }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Framer Motion Animating Menu Grid */}
        <motion.div
          key={selectedCategory}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredDishes.map((dish) => (
            <motion.div
              variants={cardVariants}
              key={dish.id}
              className="bg-white rounded-[24px] p-6 shadow-menu-card hover:shadow-menu-elevated hover:-translate-y-2 transition-all duration-500 ease-out flex flex-col group relative border-none"
            >
              {/* Rating Badge */}
              <div className="absolute top-4 right-4 bg-[#FF8100] text-white px-3 py-1 rounded-full flex items-center gap-1 z-10 shadow-sm">
                <Star className="w-3.5 h-3.5 fill-white text-white" />
                <span className="font-bold text-xs">{dish.rating}</span>
              </div>

              {/* Image Wrap */}
              <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-[#1E1B18]/5 relative">
                <img
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  src={dish.image}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Info */}
              <h3 className="font-headline-sm text-lg font-bold text-[#1E1B18] mb-2">
                {dish.name}
              </h3>
              <p className="font-body text-[#707070] text-xs md:text-sm mb-6 flex-grow leading-relaxed">
                {dish.description}
              </p>

              {/* Price and Action button */}
              <div className="flex justify-between items-center mt-auto pt-4 border-t border-[#E5E7EB]/50">
                <span className="font-extrabold text-base md:text-lg text-[#FF8100]">
                  {dish.price}
                </span>
                <button className="w-10 h-10 rounded-full bg-[#FF8100] text-white flex items-center justify-center hover:bg-[#A16207] hover:scale-105 transition-all duration-300 shadow-sm cursor-pointer border-none">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Decorative Torn Paper to About Section */}
      <TornPaper fillColor="fill-[#FFF0D4]" position="bottom" isReversed={true} />
    </section>
  );
}
