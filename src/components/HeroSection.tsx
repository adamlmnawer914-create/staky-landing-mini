"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { useRef } from "react";
import type { SiteConfig } from "@/types/config";
import { HeroFloatingOrbs } from "./FloatingOrbs";

interface HeroSectionProps {
  config: SiteConfig;
}

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function HeroSection({ config }: HeroSectionProps) {
  const { business, product, visibility } = config;
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="hero-mesh relative overflow-hidden pb-16 pt-5 md:pb-24 md:pt-7"
    >
      {/* Floating 3D Glass Orbs with parallax */}
      <HeroFloatingOrbs />

      {/* Top Glass Header with Client Brand */}
      {visibility.showHeaderBrand && (
        <div className="relative z-20 mx-auto max-w-7xl px-5 sm:px-8">
          <motion.header
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6 sm:py-3.5"
          >
            {/* Merchant Logo & Name */}
            <a href="#hero" className="flex items-center gap-3">
              {business.logoUrl ? (
                <img
                  src={business.logoUrl}
                  alt={business.logoAlt || business.name}
                  className="h-10 w-10 rounded-xl object-contain"
                />
              ) : (
                <div className="staky-gradient-bg flex h-10 w-10 items-center justify-center rounded-xl text-base font-black text-white shadow-md shadow-purple-500/25">
                  {business.name.slice(0, 1)}
                </div>
              )}
              <div className="leading-tight">
                <p className="text-base font-extrabold text-slate-900 sm:text-lg">
                  {business.name}
                </p>
                <p className="text-[11px] font-medium text-slate-500 sm:text-xs">
                  {business.tagline}
                </p>
              </div>
            </a>

            {/* Compact Quick Anchor Nav on Desktop */}
            <nav className="hidden items-center gap-6 text-sm font-bold text-slate-600 md:flex">
              {visibility.showFeaturesSection && (
                <a
                  href="#features"
                  className="transition-colors hover:text-purple-600"
                >
                  المميزات
                </a>
              )}
              {visibility.showDetailsSection && (
                <a
                  href="#details"
                  className="transition-colors hover:text-purple-600"
                >
                  التفاصيل
                </a>
              )}
              {visibility.showOrderSection && (
                <a
                  href="#order"
                  className="transition-colors hover:text-purple-600"
                >
                  الطلب والتواصل
                </a>
              )}
            </nav>

            {/* Header Mini CTA */}
            <motion.a
              href="#order"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="staky-gradient-bg rounded-xl px-4 py-2 text-xs font-bold text-white shadow-md shadow-purple-500/20 transition-shadow hover:shadow-lg sm:px-5 sm:py-2.5 sm:text-sm"
            >
              {product.heroCtaLabel}
            </motion.a>
          </motion.header>
        </div>
      )}

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto mt-10 grid max-w-7xl items-center gap-10 px-5 sm:mt-14 sm:px-8 lg:mt-16 lg:grid-cols-12 lg:gap-8">
        {/* Right Column (in RTL): Product Copy & CTA */}
        <div className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-start">
          {visibility.showHeroBadge && product.badge && (
            <motion.div
              custom={0.08}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-purple-200/80 bg-white/80 px-4 py-1.5 text-xs font-bold text-purple-700 shadow-sm backdrop-blur-md sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-orange-500" />
              <span>{product.badge}</span>
            </motion.div>
          )}

          <motion.h1
            custom={0.16}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-5 text-[2rem] font-black leading-[1.32] tracking-tight text-slate-900 sm:text-[2.75rem] lg:text-[3.1rem]"
          >
            <span className="block sm:whitespace-nowrap">{product.name}</span>
            <span className="staky-gradient-text mt-1 block pb-1.5 text-xl font-extrabold leading-[1.45] sm:text-2xl lg:text-[2rem]">
              {product.subtitle}
            </span>
          </motion.h1>

          <motion.p
            custom={0.26}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mx-auto mt-5 max-w-xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg lg:mx-0"
          >
            {product.shortDescription}
          </motion.p>

          {/* Price Block */}
          <motion.div
            custom={0.34}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <div className="glass-card inline-flex items-baseline gap-1.5 rounded-2xl px-5 py-2.5">
              <span className="font-latin text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {product.price}
              </span>
              <span className="font-latin text-base font-bold text-purple-600">
                {product.currency}
              </span>
            </div>

            {visibility.showOldPrice && product.oldPrice && (
              <div className="flex items-center gap-2">
                <span className="font-latin text-lg font-semibold text-slate-400 line-through">
                  {product.oldPrice} {product.currency}
                </span>
                {product.discountLabel && (
                  <span className="rounded-full bg-gradient-to-l from-orange-500 to-pink-500 px-3 py-1 text-xs font-extrabold text-white shadow-sm">
                    {product.discountLabel}
                  </span>
                )}
              </div>
            )}
          </motion.div>

          {/* Primary CTA Buttons */}
          <motion.div
            custom={0.42}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <motion.a
              href="#order"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="btn-sheen staky-gradient-bg relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl px-9 py-4 text-base font-extrabold text-white shadow-cta transition-shadow hover:shadow-xl sm:w-auto sm:text-lg"
            >
              <span>{product.heroCtaLabel}</span>
              <ArrowLeft className="h-5 w-5" />
            </motion.a>

            {visibility.showDetailsSection && (
              <motion.a
                href="#details"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="glass-card inline-flex w-full items-center justify-center gap-2 rounded-2xl px-7 py-4 text-base font-bold text-slate-700 transition-colors hover:text-purple-700 sm:w-auto"
              >
                اكتشف التفاصيل
              </motion.a>
            )}
          </motion.div>

          {/* Quick Highlight Pills */}
          {visibility.showHeroStats && product.quickHighlights.length > 0 && (
            <motion.div
              custom={0.5}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-3.5"
            >
              {product.quickHighlights.map((item) => (
                <div
                  key={item.label}
                  className="glass-card rounded-2xl px-3 py-3 text-center"
                >
                  <p className="staky-gradient-text text-sm font-black sm:text-base">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-500 sm:text-xs">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Left Column (in RTL): Prominent Floating 3D Product Stage */}
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="relative order-1 flex items-center justify-center lg:order-2 lg:col-span-6"
        >
          {/* Radiant Back Glow Halo */}
          <motion.div
            animate={{ scale: [1, 1.07, 1], opacity: [0.65, 0.85, 0.65] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-6 rounded-full bg-gradient-to-tr from-purple-400/30 via-pink-300/25 to-orange-300/30 blur-3xl"
          />

          {/* Main 3D Glass Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card relative w-full max-w-[500px] overflow-hidden rounded-[2.25rem] p-4 sm:p-5"
          >
            {/* Subtle top prism bar */}
            <div className="staky-gradient-bg absolute inset-x-10 top-0 h-1 rounded-b-full opacity-75" />

            <motion.div
              animate={{ y: [-7, 9, -7] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-square w-full overflow-hidden rounded-[1.75rem] bg-white"
            >
              <img
                src={product.heroImage.src}
                alt={product.heroImage.alt}
                className="h-full w-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Floating Glass Callout Badge — Top Right */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="glass-pill absolute -right-1 top-6 z-20 hidden items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:flex md:right-0"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-sm">
              <CheckCircle2 className="h-4 w-4" />
            </span>
            <div className="text-start leading-tight">
              <p className="text-xs font-extrabold text-slate-900">
                جودة مضمونة
              </p>
              <p className="text-[10px] font-semibold text-slate-500">
                دفع عند الاستلام
              </p>
            </div>
          </motion.div>

          {/* Floating Glass Callout Badge — Bottom Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.68 }}
            className="glass-pill absolute -left-1 bottom-8 z-20 hidden items-center gap-2.5 rounded-2xl px-4 py-2.5 sm:flex md:left-0"
          >
            <span className="orb-3d-orange h-6 w-6 rounded-full" />
            <div className="text-start leading-tight">
              <p className="text-xs font-extrabold text-slate-900">
                شحن سريع
              </p>
              <p className="text-[10px] font-semibold text-slate-500">
                24–48 ساعة
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
