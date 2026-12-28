"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { SiteConfig } from "@/types/config";
import { DetailsSection } from "./DetailsSection";
import { FeaturesSection } from "./FeaturesSection";
import { HeroSection } from "./HeroSection";
import { OrderContactSection } from "./OrderContactSection";

interface LandingPageClientProps {
  config: SiteConfig;
}

export function LandingPageClient({ config }: LandingPageClientProps) {
  const { visibility, product } = config;
  const whatsappUrl = buildWhatsAppUrl(config);
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingCta(window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen overflow-x-clip bg-white">
        {/* Section 1: Product Hero */}
        <HeroSection config={config} />

        {/* Section 2: Product Features */}
        {visibility.showFeaturesSection && <FeaturesSection config={config} />}

        {/* Section 3: Product Details, Usage & Box Contents */}
        {visibility.showDetailsSection && <DetailsSection config={config} />}

        {/* Section 4: Order, Contact & Original STAKY Footer */}
        {visibility.showOrderSection && <OrderContactSection config={config} />}

        {/* Floating Quick WhatsApp Order Pill (appears smoothly after scrolling) */}
        <AnimatePresence>
          {visibility.showFloatingOrderButton && showFloatingCta && (
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 360, damping: 26 }}
              className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-emerald-500 to-teal-500 px-5 py-3 text-sm font-extrabold text-white shadow-cta-whatsapp sm:bottom-6 sm:left-6"
              aria-label="تواصل عبر واتساب مع STAKY Store"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="hidden sm:inline">اطلب صفحة الآن</span>
              <span className="font-latin text-xs font-black opacity-95">
                {product.price} {product.currency}
              </span>
            </motion.a>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
