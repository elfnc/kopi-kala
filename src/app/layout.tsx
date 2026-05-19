import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "Kopi Kala - Playful Modern Cafe & Premium Coffee Shop",
  description: "Start your day with Kopi Kala. Experience the perfect blend of organic tactility and modern flavor. Crafted for the modern palate, served with playful elegance.",
  keywords: ["Kopi Kala", "Cafe Jakarta", "Premium Coffee Shop", "Playful Modern Cafe", "Signature Coffee", "Best Coffee Jakarta"],
  openGraph: {
    title: "Kopi Kala - Playful Modern Cafe & Premium Coffee Shop",
    description: "Start your day with Kopi Kala. Experience the perfect blend of organic tactility and modern flavor.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${playfairDisplay.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-on-background selection:bg-primary-container selection:text-on-primary-container">
        {children}
      </body>
    </html>
  );
}
