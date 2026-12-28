"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface HeroFloatingOrbsProps {
  className?: string;
}

/**
 * Pure GPU-accelerated 3D glossy orbs with gentle floating + scroll parallax.
 * Lightweight, ultra-smooth on mobile, respects reduced motion automatically via MotionConfig.
 */
export function HeroFloatingOrbs({ className = "" }: HeroFloatingOrbsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const ySlow = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yFast = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const yMid = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Large soft translucent glass ring top-left */}
      <motion.div
        style={{ y: ySlow }}
        animate={{ rotate: [0, 12, 0], scale: [1, 1.04, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-20 top-20 h-64 w-64 rounded-full border-[22px] border-white/60 bg-gradient-to-br from-purple-200/30 via-blue-200/20 to-pink-200/30 shadow-[0_24px_60px_rgba(124,58,237,0.12)] backdrop-blur-sm md:h-80 md:w-80"
      />

      {/* Glossy 3D purple sphere */}
      <motion.div
        style={{ y: yFast }}
        animate={{ y: [-10, 12, -10], x: [-4, 6, -4] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="orb-3d-purple absolute right-[8%] top-[18%] h-10 w-10 rounded-full opacity-90 md:h-14 md:w-14"
      />

      {/* Glossy 3D orange-pink sphere */}
      <motion.div
        style={{ y: yMid }}
        animate={{ y: [10, -14, 10], x: [4, -4, 4] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
        className="orb-3d-orange absolute bottom-[18%] left-[10%] h-9 w-9 rounded-full opacity-90 md:h-12 md:w-12"
      />

      {/* Glossy 3D blue sphere */}
      <motion.div
        style={{ y: ySlow }}
        animate={{ y: [-8, 10, -8] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="orb-3d-blue absolute bottom-[24%] right-[14%] hidden h-8 w-8 rounded-full opacity-85 sm:block md:h-10 md:w-10"
      />

      {/* Subtle translucent glass bubble */}
      <motion.div
        style={{ y: yFast }}
        animate={{ y: [6, -10, 6], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="orb-3d-glass absolute left-[24%] top-[12%] h-12 w-12 rounded-full md:h-16 md:w-16"
      />
    </div>
  );
}
