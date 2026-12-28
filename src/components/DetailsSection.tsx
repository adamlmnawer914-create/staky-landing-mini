"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, PackageCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import type { SiteConfig } from "@/types/config";
import { SectionHeading } from "./SectionHeading";

interface DetailsSectionProps {
  config: SiteConfig;
}

export function DetailsSection({ config }: DetailsSectionProps) {
  const { product, detailsSection, visibility } = config;
  const images = product.galleryImages.length
    ? product.galleryImages
    : [product.heroImage];
  const [activeIndex, setActiveIndex] = useState(0);
  const currentImage = images[activeIndex] ?? images[0];

  return (
    <section
      id="details"
      className="relative overflow-hidden bg-white py-16 md:py-24"
    >
      {/* Soft radial gradient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-64 w-64 rounded-full bg-blue-200/18 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-pink-200/18 blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={detailsSection.eyebrow}
          title={detailsSection.title}
        />

        {/* Top Split: Interactive Gallery + Benefits */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Gallery */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="glass-card overflow-hidden rounded-[2rem] p-3 sm:p-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-white">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImage.src}
                    src={currentImage.src}
                    alt={currentImage.alt}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {currentImage.caption && (
                <p className="mt-3 px-2 text-center text-xs font-bold text-slate-500 sm:text-sm">
                  {currentImage.caption}
                </p>
              )}
            </div>

            {/* Thumbnail Selector */}
            {images.length > 1 && (
              <div className="mt-4 flex items-center justify-center gap-3">
                {images.map((img, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <motion.button
                      key={img.src}
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`عرض الصورة ${idx + 1}: ${img.alt}`}
                      className={`relative h-16 w-20 overflow-hidden rounded-2xl border-2 bg-white p-1 transition-all sm:h-20 sm:w-24 ${
                        isActive
                          ? "border-purple-500 shadow-md shadow-purple-500/20"
                          : "border-white/80 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="h-full w-full rounded-xl object-cover"
                      />
                    </motion.button>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Details & Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
              {detailsSection.description}
            </p>

            {/* Benefits List */}
            <ul className="mt-7 space-y-3.5">
              {detailsSection.benefits.map((benefit, idx) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-card flex items-start gap-3.5 rounded-2xl p-4"
                >
                  <span className="staky-gradient-bg mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-white shadow-sm">
                    <Check className="h-4 w-4 stroke-[3]" />
                  </span>
                  <span className="text-sm font-bold leading-relaxed text-slate-800 sm:text-base">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Split: Usage Steps + Box Contents */}
        {(visibility.showUsageSteps || visibility.showBoxContents) && (
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {/* Usage Steps */}
            {visibility.showUsageSteps && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className={`glass-card rounded-3xl p-6 sm:p-8 ${
                  visibility.showBoxContents ? "lg:col-span-7" : "lg:col-span-12"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-blue-500 text-white shadow-md shadow-purple-500/20">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    {detailsSection.usageTitle}
                  </h3>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {detailsSection.usageSteps.map((step, i) => (
                    <motion.div
                      key={step.number}
                      whileHover={{ y: -4 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      className="rounded-2xl border border-purple-100/80 bg-white/75 p-4 shadow-sm"
                    >
                      <span
                        className="font-latin inline-flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold text-white"
                        style={{
                          background:
                            i === 0
                              ? "linear-gradient(135deg, #7C3AED, #3B82F6)"
                              : i === 1
                              ? "linear-gradient(135deg, #EC4899, #8B5CF6)"
                              : "linear-gradient(135deg, #F97316, #FACC15)",
                        }}
                      >
                        {step.number}
                      </span>
                      <h4 className="mt-3 text-base font-extrabold text-slate-900">
                        {step.title}
                      </h4>
                      <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-600 sm:text-sm">
                        {step.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Box Contents */}
            {visibility.showBoxContents && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className={`glass-card rounded-3xl p-6 sm:p-8 ${
                  visibility.showUsageSteps ? "lg:col-span-5" : "lg:col-span-12"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-orange-400 text-white shadow-md shadow-pink-500/20">
                    <PackageCheck className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    {detailsSection.contentsTitle}
                  </h3>
                </div>

                <ul className="mt-5 divide-y divide-slate-200/70">
                  {detailsSection.boxContents.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center justify-between gap-3 py-3 text-sm font-bold text-slate-800 sm:text-base"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500" />
                        {item.label}
                      </span>
                      {item.quantity && (
                        <span className="font-latin shrink-0 rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-extrabold text-purple-700">
                          {item.quantity}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
