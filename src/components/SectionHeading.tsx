"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`${
        isCenter ? "mx-auto text-center" : "text-start"
      } max-w-2xl`}
    >
      <span className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold tracking-wide text-purple-700 md:text-sm">
        <span className="h-2 w-2 rounded-full bg-gradient-to-tr from-purple-600 via-pink-500 to-orange-400" />
        {eyebrow}
      </span>

      <h2 className="mt-4 text-3xl font-extrabold leading-[1.42] tracking-tight text-slate-900 sm:text-4xl sm:leading-[1.4] lg:text-[2.6rem] lg:leading-[1.38]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
