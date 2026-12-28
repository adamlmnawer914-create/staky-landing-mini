/**
 * Lightweight pure-CSS GPU-composited 3D orbs.
 * No JS scroll listeners, no animated backdrop-blur, zero stutter on mobile & desktop.
 */
export function HeroFloatingOrbs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Static soft decorative glass ring (never repaints) */}
      <div className="absolute -left-20 top-20 h-60 w-60 rounded-full border-[18px] border-white/55 bg-gradient-to-br from-purple-200/20 via-blue-200/15 to-pink-200/20 md:h-72 md:w-72" />

      {/* Glossy 3D purple sphere — pure CSS translate3d float */}
      <div className="orb-3d-purple animate-orb-slow absolute right-[7%] top-[19%] h-10 w-10 rounded-full opacity-90 md:h-12 md:w-12" />

      {/* Glossy 3D orange-pink sphere — pure CSS translate3d float */}
      <div className="orb-3d-orange animate-orb-alt absolute bottom-[18%] left-[9%] h-9 w-9 rounded-full opacity-90 md:h-11 md:w-11" />

      {/* Static subtle blue accent sphere */}
      <div className="orb-3d-blue absolute bottom-[25%] right-[13%] hidden h-8 w-8 rounded-full opacity-80 sm:block" />
    </div>
  );
}
