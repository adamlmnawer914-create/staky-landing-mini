"use client";

import { motion } from "framer-motion";
import { Clock, MessageCircle, Sparkles } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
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
  const { demoStore, product, visibility } = config;
  const whatsappUrl = buildWhatsAppUrl(config);

  return (
    <section
      id="hero"
      className="hero-mesh relative overflow-x-clip pb-16 pt-28 sm:pt-32 md:pb-24 md:pt-36"
    >
      {/* Pure CSS GPU-friendly 3D Orbs */}
      <HeroFloatingOrbs />

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Right Column (in RTL): Product Showcase Copy & CTA */}
        <div className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-start">
          {visibility.showHeroBadge && product.badge && (
            <motion.div
              custom={0.04}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-purple-200/80 bg-white/90 px-4 py-1.5 text-xs font-bold text-slate-700 shadow-sm sm:text-sm lg:justify-start"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-orange-500" />
              {demoStore ? (
                <>
                  <span>
                    صفحة هبوط تجريبية لمتجر{" "}
                    <span
                      dir="ltr"
                      className="font-latin inline-block font-extrabold text-slate-950"
                    >
                      {demoStore.name}{" "}
                      <span className="bg-gradient-to-l from-orange-500 via-pink-500 to-indigo-500 bg-clip-text text-transparent">
                        {demoStore.nameAccent}
                      </span>
                    </span>
                  </span>
                  <span className="text-slate-300" aria-hidden="true">
                    •
                  </span>
                  <span className="text-purple-700">
                    من تصميم{" "}
                    <span dir="ltr" className="font-latin inline-block font-extrabold">
                      STAKY
                    </span>
                  </span>
                </>
              ) : (
                <span className="text-purple-700">{product.badge}</span>
              )}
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

          {/* Price & Turnaround Block */}
          <motion.div
            custom={0.22}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <div className="glass-card inline-flex items-baseline gap-1.5 rounded-2xl px-5 py-2.5">
              <span className="text-xs font-bold text-slate-500">السعر:</span>
              <span className="font-latin text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {product.price}
              </span>
              <span className="font-latin text-base font-bold text-purple-600">
                {product.currency}
              </span>
            </div>

            <div className="glass-card inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold text-slate-800">
              <Clock className="h-4 w-4 text-purple-600" />
              <span>مدة التنفيذ:</span>
              <span className="staky-gradient-text font-black">24–48 ساعة</span>
            </div>
          </motion.div>

          {/* Primary WhatsApp CTA Buttons */}
          <motion.div
            custom={0.28}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-l from-emerald-500 via-green-500 to-teal-500 px-8 py-4 text-base font-extrabold text-white shadow-cta-whatsapp transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98] sm:w-auto sm:text-lg"
            >
              <MessageCircle className="h-5 w-5" />
              <span>{product.heroCtaLabel}</span>
            </a>

            {visibility.showDetailsSection && (
              <a
                href="#details"
                className="glass-card inline-flex w-full items-center justify-center gap-2 rounded-2xl px-7 py-4 text-base font-bold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:text-purple-700 active:scale-[0.98] sm:w-auto"
              >
                عرض المنتج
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

              {/* Clear Store Ownership Label inside Product Card */}
              {demoStore && (
                <div className="glass-pill absolute right-3 top-3 z-10 inline-flex items-center gap-2 rounded-full px-3 py-1.5 sm:right-4 sm:top-4 sm:px-3.5">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-indigo-500 via-fuchsia-500 to-orange-400 shadow-sm"
                  />
                  <span className="text-[11px] font-bold text-slate-700 sm:text-xs">
                    {demoStore.productOwnerLabel || `منتج من ${demoStore.name} ${demoStore.nameAccent ?? ""}`}
                  </span>
                </div>
              )}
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
              <MessageCircle className="h-4 w-4" />
            </span>
            <div className="text-start leading-tight">
              <p className="text-xs font-extrabold text-slate-900">
                جاهزة للاستخدام
              </p>
              <p className="text-[10px] font-semibold text-slate-500">
                زر WhatsApp مباشر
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
                مدة التنفيذ
              </p>
              <p className="text-[10px] font-bold text-purple-600">
                24–48 ساعة
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
