"use client";

import { motion } from "framer-motion";
import {
  Award,
  BatteryCharging,
  CheckCircle2,
  Headphones,
  Heart,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  VolumeX,
  Wind,
  Zap,
} from "lucide-react";
import type { FeatureIconKey, SiteConfig } from "@/types/config";
import { SectionHeading } from "./SectionHeading";

interface FeaturesSectionProps {
  config: SiteConfig;
}

const iconMap: Record<FeatureIconKey, React.ComponentType<{ className?: string }>> = {
  volume: VolumeX,
  battery: BatteryCharging,
  sparkles: Sparkles,
  zap: Zap,
  shield: ShieldCheck,
  award: Award,
  truck: Truck,
  heart: Heart,
  check: CheckCircle2,
  star: Star,
  headphones: Headphones,
  wind: Wind,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function FeaturesSection({ config }: FeaturesSectionProps) {
  const { featuresSection } = config;

  return (
    <section
      id="features"
      className="section-soft-mesh relative overflow-hidden py-16 md:py-24"
    >
      {/* Subtle decorative floating blur orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 h-64 w-64 rounded-full bg-purple-300/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-1/4 h-64 w-64 rounded-full bg-orange-300/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={featuresSection.eyebrow}
          title={featuresSection.title}
          subtitle={featuresSection.subtitle}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className={`mt-12 grid gap-5 sm:grid-cols-2 ${
            featuresSection.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
          }`}
        >
          {featuresSection.items.map((feature) => {
            const Icon = iconMap[feature.icon] ?? Sparkles;

            return (
              <motion.article
                key={feature.id}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="glass-card group relative flex flex-col overflow-hidden rounded-3xl p-6 transition-shadow hover:shadow-glass-hover"
              >
                {/* Hover Ambient Corner Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-10 -top-10 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-45"
                  style={{
                    background: `linear-gradient(135deg, ${feature.gradientFrom}, ${feature.gradientTo})`,
                  }}
                />

                {/* 3D Floating Icon Badge */}
                <div className="relative flex items-center justify-between">
                  <motion.div
                    whileHover={{ rotate: [0, -6, 6, 0], scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${feature.gradientFrom}, ${feature.gradientTo})`,
                      boxShadow: `0 14px 28px -8px ${feature.gradientFrom}66, inset 0 2px 4px rgba(255,255,255,0.45)`,
                    }}
                  >
                    <Icon className="h-7 w-7" />
                  </motion.div>

                  {feature.tag && (
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-extrabold"
                      style={{
                        color: feature.gradientFrom,
                        backgroundColor: `${feature.gradientFrom}14`,
                      }}
                    >
                      {feature.tag}
                    </span>
                  )}
                </div>

                {/* Title & Copy */}
                <h3 className="mt-5 text-lg font-extrabold text-slate-900 sm:text-xl">
                  {feature.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm font-medium leading-relaxed text-slate-600">
                  {feature.description}
                </p>

                {/* Subtle bottom gradient accent line */}
                <div
                  className="mt-6 h-1 w-12 rounded-full transition-all duration-300 group-hover:w-20"
                  style={{
                    background: `linear-gradient(90deg, ${feature.gradientFrom}, ${feature.gradientTo})`,
                  }}
                />
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
