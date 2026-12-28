"use client";

import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import type { SiteConfig } from "@/types/config";
import { HeroFloatingOrbs } from "./FloatingOrbs";

interface HeroSectionProps {
  config: SiteConfig;
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function HeroSection({ config }: HeroSectionProps) {
  const { business, product, visibility } = config;

  return (
    <section
      id="hero"
      className="hero-mesh relative overflow-x-clip pb-16 pt-4 md:pb-24 md:pt-6"
    >
      {/* Pure CSS GPU-friendly 3D Orbs */}
      <HeroFloatingOrbs />

      {/* Top Glass Header with STAKY Store Brand — Always visible immediately (no opacity:0 initial state) */}
      {visibility.showHeaderBrand && (
        <div className="sticky top-3 z-40 mx-auto max-w-7xl px-4 sm:px-8">
          <header className="glass-card flex items-center justify-between gap-2.5 rounded-2xl bg-white/95 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3.5">
            {/* Agency Rectangular Logo & Name (Top Right in RTL) */}
            <a href="#hero" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              {business.logoUrl ? (
                <div className="flex shrink-0 items-center rounded-xl bg-white px-2 py-1 shadow-sm ring-1 ring-slate-200/70 sm:px-2.5 sm:py-1.5">
                  <img
                    src={business.logoUrl}
                    alt={business.logoAlt || business.name}
                    className="h-8 w-auto max-w-[135px] object-contain sm:h-11 sm:max-w-[190px]"
                  />
                </div>
              ) : (
                <div className="staky-gradient-bg flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-base font-black text-white shadow-md shadow-purple-500/20 sm:h-10 sm:w-10">
                  {business.name.slice(0, 1)}
                </div>
              )}
              <div className="hidden leading-tight sm:block">
                <p
                  dir="ltr"
                  className="font-latin text-start text-sm font-extrabold tracking-tight text-slate-900"
                >
                  {business.name}
                </p>
                <p className="text-[11px] font-medium text-slate-500">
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
                  تفاصيل العرض
                </a>
              )}
              {visibility.showOrderSection && (
                <a
                  href="#order"
                  className="transition-colors hover:text-purple-600"
                >
                  تواصل مع STAKY Store
                </a>
              )}
            </nav>

            {/* Header Mini CTA */}
            <a
              href="#order"
              className="staky-gradient-bg shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-purple-500/20 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] sm:px-5 sm:py-2.5 sm:text-sm"
            >
              {product.heroCtaLabel}
            </a>
          </header>
        </div>
      )}

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto mt-10 grid max-w-7xl items-center gap-10 px-5 sm:mt-14 sm:px-8 lg:mt-14 lg:grid-cols-12 lg:gap-8">
        {/* Right Column (in RTL): Product Showcase Copy & CTA */}
        <div className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-start">
          {visibility.showHeroBadge && product.badge && (
            <motion.div
              custom={0.04}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-purple-200/80 bg-white/90 px-4 py-1.5 text-xs font-bold text-purple-700 shadow-sm sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-orange-500" />
              <span>{product.badge}</span>
            </motion.div>
          )}

          <motion.h1
            custom={0.1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-5 text-[2rem] font-black leading-[1.32] tracking-tight text-slate-900 sm:text-[2.7rem] lg:text-[3.05rem]"
          >
            <span className="block sm:whitespace-nowrap">{product.name}</span>
            <span className="staky-gradient-text mt-1 block pb-1.5 text-xl font-extrabold leading-[1.45] sm:text-2xl lg:text-[1.95rem]">
              {product.subtitle}
            </span>
          </motion.h1>

          <motion.p
            custom={0.16}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mx-auto mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg lg:mx-0"
          >
            {product.shortDescription}
          </motion.p>

          {/* Price Block (Demo Sample / Package Reference) */}
          <motion.div
            custom={0.22}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <div className="glass-card inline-flex items-baseline gap-1.5 rounded-2xl px-5 py-2.5">
              <span className="text-xs font-bold text-slate-500">سعر الباقة:</span>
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
            custom={0.28}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <a
              href="#order"
              className="btn-sheen staky-gradient-bg relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl px-9 py-4 text-base font-extrabold text-white shadow-cta transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98] sm:w-auto sm:text-lg"
            >
              <span>{product.heroCtaLabel}</span>
              <ArrowLeft className="h-5 w-5" />
            </a>

            {visibility.showDetailsSection && (
              <a
                href="#details"
                className="glass-card inline-flex w-full items-center justify-center gap-2 rounded-2xl px-7 py-4 text-base font-bold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:text-purple-700 active:scale-[0.98] sm:w-auto"
              >
                اكتشف تفاصيل النموذج
              </a>
            )}
          </motion.div>

          {/* Quick Highlight Pills */}
          {visibility.showHeroStats && product.quickHighlights.length > 0 && (
            <motion.div
              custom={0.34}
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

        {/* Left Column (in RTL): Prominent Lightweight 3D Product Stage */}
        <div className="relative order-1 flex items-center justify-center lg:order-2 lg:col-span-6">
          {/* Static soft radial glow (NO infinite blur repaint) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-purple-300/25 via-pink-200/20 to-orange-200/25 blur-2xl"
          />

          {/* Main 3D Glass Showcase Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card relative w-full max-w-[490px] overflow-hidden rounded-[2.25rem] p-4 sm:p-5"
          >
            {/* Subtle top prism bar */}
            <div className="staky-gradient-bg absolute inset-x-10 top-0 h-1 rounded-b-full opacity-80" />

            <div className="animate-float-soft relative aspect-square w-full overflow-hidden rounded-[1.75rem] bg-white">
              <img
                src={product.heroImage.src}
                alt={product.heroImage.alt}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Floating Glass Callout Badge — Top Right */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="glass-pill absolute -right-1 top-6 z-20 hidden items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:flex md:right-0"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-sm">
              <CheckCircle2 className="h-4 w-4" />
            </span>
            <div className="text-start leading-tight">
              <p className="text-xs font-extrabold text-slate-900">
                نموذج جاهز للعرض
              </p>
              <p className="text-[10px] font-semibold text-slate-500">
                Live Agency Demo
              </p>
            </div>
          </motion.div>

          {/* Floating Glass Callout Badge — Bottom Left */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.4 }}
            className="glass-pill absolute -left-1 bottom-8 z-20 hidden items-center gap-2.5 rounded-2xl px-4 py-2.5 sm:flex md:left-0"
          >
            <span className="orb-3d-orange h-6 w-6 rounded-full" />
            <div className="text-start leading-tight">
              <p className="text-xs font-extrabold text-slate-900">
                أداء خفيف وسريع
              </p>
              <p className="text-[10px] font-semibold text-slate-500">
                متجاوب على الهاتف
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
