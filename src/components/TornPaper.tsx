import React from "react";

interface TornPaperProps {
  fillColor: string; // Tailwind class, e.g., 'fill-white', 'fill-bg-cream', 'fill-surface'
  position: "top" | "bottom";
  isReversed?: boolean;
}

export default function TornPaper({
  fillColor,
  position,
  isReversed = false,
}: TornPaperProps) {
  const positionClass = position === "top" ? "top-0 -translate-y-full" : "bottom-0 translate-y-[1px]";
  const rotateStyle = isReversed ? { transform: "rotate(180deg)" } : undefined;

  return (
    <div className={`absolute left-0 w-full overflow-hidden leading-none z-20 pointer-events-none ${positionClass}`}>
      <svg
        className="relative block w-full h-[40px] md:h-[60px] lg:h-[90px]"
        preserveAspectRatio="none"
        style={rotateStyle}
        viewBox="0 0 1200 120"
      >
        {/* Layer 2: Tactile hand-torn paper fiber/shadow accent offset using Kopi Kala brand warm orange tint */}
        <path
          className="fill-[#FF8100]/15"
          d="M0,0 L1200,0 L1200,78 C1170,82 1152,65 1130,72 C1105,80 1088,68 1065,75 C1045,81 1025,62 1000,70 C975,78 958,66 935,73 C915,79 895,60 870,68 C845,76 828,64 805,71 C785,77 765,58 740,66 C715,74 698,62 675,69 C655,75 635,56 610,64 C585,72 568,60 545,67 C525,73 505,54 480,62 C455,70 438,58 415,65 C395,71 375,52 350,60 C325,68 308,56 285,63 C265,69 245,50 220,58 C195,66 178,54 155,61 C135,67 115,48 90,56 C65,64 48,52 25,59 C10,63 5,55 0,60 Z"
        />
        {/* Layer 1: Main Solid Path */}
        <path
          className={fillColor}
          d="M0,0 L1200,0 L1200,72 C1170,76 1152,59 1130,66 C1105,74 1088,62 1065,69 C1045,75 1025,56 1000,64 C975,72 958,60 935,67 C915,73 895,54 870,62 C845,70 828,58 805,65 C785,71 765,52 740,60 C715,68 698,56 675,63 C655,69 635,50 610,58 C585,66 568,54 545,61 C525,67 505,48 480,56 C455,64 438,52 415,59 C395,65 375,46 350,54 C325,62 308,50 285,57 C265,63 245,44 220,52 C195,60 178,48 155,55 C135,61 115,42 90,50 C65,58 48,46 25,53 C10,57 5,49 0,54 Z"
        />
      </svg>
    </div>
  );
}
