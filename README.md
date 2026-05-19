# Kopi Kala — Premium Café Landing Page

Kopi Kala is a premium, modern editorial single-page landing page designed for an upscale café located in Sudirman Central Business District (SCBD), Jakarta. This application is built with high-performance rendering benchmarks, featuring responsive visual design systems, custom hand-torn card transitions, and fluid scroll-linked animations.

---

## Technical Stack

* **Core Framework**: Next.js 16 (App Router, React 19)
* **Styling Engine**: Tailwind CSS v4
* **Animation Libraries**: Framer Motion, GSAP (GreenSock Animation Platform) & ScrollTrigger
* **Iconography**: Lucide React
* **Package Manager**: pnpm

---

## Architectural Features

### 1. Modern Editorial Design System
* **Visual Contrast**: Sophisticated dark-to-light theme layout utilizing Plus Jakarta Sans for displays, Inter for descriptions, and Playfair Display for elegant serif accents.
* **Organic Torn Transitions**: Hand-crafted deckled-edge paper transitions (`TornPaper.tsx`) built using custom Bezier curves that dynamically blend section boundaries.
* **Floating Decorative Assets**: Custom high-resolution vector botanical leaves, golden espresso beans, and coffee drop ripples floating with independent parallax scroll speeds.

### 2. Lightspeed Rendering & Performance Benchmarks
* **Static High-Resolution Hero Backdrop**: Replaced expensive runtime background video loops with a static Unsplash barista counter image covered by double vignette shading overlays, lowering composite GPU overhead to zero.
* **Largest Contentful Paint (LCP) Optimization**: Main signature coffee glass asset preloaded with high fetch priority (`loading="eager" fetchPriority="high" decoding="async"`) to ensure immediate rendering.
* **Deferred Offscreen Loading**: All secondary images within About, Menu, and Gallery sections utilize native deferred loading (`loading="lazy" decoding="async"`) to keep frame rate constant at 60 FPS.

### 3. Snappy Waltz Entrance Choreographies
* **Snappy Viewport Load**: Initial entry waltz animations compressed from 1.8s down to 0.7s - 0.9s duration.
* **Tight Staggered Delays**: Staggered delays compressed down to a 0.1s - 0.4s window, providing an instant, energetic, and highly premium page entrance on load.
* **Dynamic Grid Filters**: Menu selection tabs are bound to category state keys (`key={selectedCategory}`), ensuring a bulletproof layout lifecycle that re-triggers the waltz cascade cleanly upon every tab switch.

### 4. Fully Responsive Map & Reservations Integration
* **Mobile-Optimized Google Maps**: SCBD interactive map panel adjusts dynamically across all viewport breakpoints (`h-[320px]` on mobile devices for comfortable single-column browsing, rising to `h-[480px]` on desktop).
* **Glassmorphic floating cards**: Overlay info cards with clear GPS direction CTA links to official Sudirman coordinates.
* **Indonesia WhatsApp API Integration**: Dynamic validation and serialization of customer names, dates, times, and requests into clean bullet points for WhatsApp redirection.

---

## Getting Started

### Prerequisites

Ensure you have Node.js (v18.x or later) and pnpm installed.

### Installation

1. Install all workspace dependencies:
   ```bash
   pnpm install
   ```

2. Start the local development server:
   ```bash
   pnpm dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Build and Deployment

To compile a highly optimized static production bundle:

```bash
pnpm build
```

To run the compiled production bundle locally:

```bash
pnpm start
```
