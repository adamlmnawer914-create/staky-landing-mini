"use client";

import { motion } from "framer-motion";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { ContactItem, SiteConfig } from "@/types/config";
import { SectionHeading } from "./SectionHeading";

interface OrderContactSectionProps {
  config: SiteConfig;
}

const contactIconMap: Record<
  ContactItem["icon"],
  React.ComponentType<{ className?: string }>
> = {
  phone: Phone,
  mail: Mail,
  map: MapPin,
  clock: Clock,
  truck: Truck,
  shield: ShieldCheck,
};

export function OrderContactSection({ config }: OrderContactSectionProps) {
  const { product, orderSection, visibility, stakyFooter } = config;
  const whatsappUrl = buildWhatsAppUrl(config);

  return (
    <section
      id="order"
      className="hero-mesh relative overflow-hidden pb-28 pt-16 sm:pb-16 md:pt-24"
    >
      {/* Decorative subtle 3D orbs (pure CSS GPU float) */}
      <div
        aria-hidden="true"
        className="orb-3d-purple animate-orb-slow pointer-events-none absolute right-[6%] top-20 hidden h-12 w-12 rounded-full opacity-80 lg:block"
      />
      <div
        aria-hidden="true"
        className="orb-3d-orange animate-orb-alt pointer-events-none absolute left-[7%] top-40 hidden h-11 w-11 rounded-full opacity-80 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={orderSection.eyebrow}
          title={orderSection.title}
          subtitle={orderSection.subtitle}
        />

        {/* Main Order Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card relative mx-auto mt-10 max-w-5xl overflow-hidden rounded-[2.25rem] p-6 sm:p-10"
        >
          {/* Top STAKY Prism Bar */}
          <div className="staky-gradient-bg absolute inset-x-0 top-0 h-1.5" />

          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Summary Bullets (10 Package Features in balanced 2-col grid) */}
            <div className="lg:col-span-7">
              <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                {orderSection.summaryTitle}
              </h3>

              <p className="mt-1.5 text-sm font-bold text-purple-600">
                المواصفات المشمولة:
              </p>

              <ul className="mt-4 space-y-3">
                {orderSection.summaryBullets.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-bold leading-snug text-slate-700 sm:text-base"
                  >
                    <span className="font-latin mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 text-[10px] font-black text-white shadow-sm">
                      {idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-purple-50/90 px-4 py-1.5 text-xs font-bold text-purple-700 sm:text-sm">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                {orderSection.guaranteeNote}
              </p>
            </div>

            {/* Price & WhatsApp CTA */}
            <div className="flex flex-col items-center rounded-3xl border border-white/90 bg-white/80 p-6 text-center shadow-inner lg:col-span-5">
              <p className="text-xs font-extrabold tracking-wide text-slate-500 sm:text-sm">
                السعر المعروض
              </p>

              <div className="mt-2 flex items-baseline justify-center gap-1.5">
                <span className="staky-gradient-text font-latin text-5xl font-black tracking-tight sm:text-[3.5rem]">
                  {product.price}
                </span>
                <span className="font-latin text-xl font-extrabold text-slate-700">
                  {product.currency}
                </span>
              </div>

              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3.5 py-1 text-xs font-extrabold text-purple-700">
                <Clock className="h-3.5 w-3.5" />
                <span>مدة التنفيذ: 24–48 ساعة</span>
              </div>

              {visibility.showOldPrice && product.oldPrice && (
                <p className="mt-1 font-latin text-sm font-semibold text-slate-400 line-through">
                  {product.oldPrice} {product.currency}
                </p>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen relative mt-6 inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-l from-emerald-500 via-green-500 to-teal-500 px-6 py-4 text-base font-extrabold text-white shadow-cta-whatsapp transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98] sm:text-lg"
              >
                <MessageCircle className="h-6 w-6 fill-white/15" />
                <span>{product.orderCtaLabel}</span>
              </a>

              <p dir="ltr" className="font-latin mt-3 text-xs font-bold text-slate-600">
                +212 6 58 23 05 26
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact Info Cards */}
        {visibility.showContactCards && orderSection.contacts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2"
          >
            {orderSection.contacts.map((contact) => {
              const Icon = contactIconMap[contact.icon] ?? Phone;
              const isLtr = contact.icon === "phone" || contact.icon === "mail";
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 text-purple-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 text-start">
                    <p className="text-[11px] font-bold text-slate-500 sm:text-xs">
                      {contact.label}
                    </p>
                    <p
                      dir={isLtr ? "ltr" : "rtl"}
                      className={`text-sm font-extrabold text-slate-900 ${
                        isLtr ? "font-latin text-end sm:text-start" : ""
                      }`}
                    >
                      {contact.value}
                    </p>
                  </div>
                </>
              );

              if (contact.href) {
                return (
                  <a
                    key={contact.id}
                    href={contact.href}
                    className="glass-card flex items-center gap-3 rounded-2xl p-4 transition-transform hover:-translate-y-1"
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div
                  key={contact.id}
                  className="glass-card flex items-center gap-3 rounded-2xl p-4"
                >
                  {content}
                </div>
              );
            })}
          </motion.div>
        )}

        {/* Footer with ORIGINAL STAKY Logo untouched */}
        {visibility.showStakyFooter && (
          <footer className="mt-16 border-t border-purple-200/50 pt-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto flex max-w-md flex-col items-center gap-4"
            >
              <a
                href={stakyFooter.websiteUrl}
                className="inline-flex rounded-3xl bg-white p-3 shadow-[0_14px_38px_-14px_rgba(124,58,237,0.18)] ring-1 ring-slate-100 transition-transform hover:scale-105"
                aria-label="STAKY — Make Ideas Move."
              >
                <img
                  src={stakyFooter.logoPath}
                  alt="STAKY — Make Ideas Move."
                  className="h-24 w-auto object-contain sm:h-28"
                />
              </a>

              <p
                dir="ltr"
                className="font-latin text-xs font-bold tracking-wide text-slate-600 sm:text-sm"
              >
                {stakyFooter.creditText}
              </p>

              <p
                dir="ltr"
                className="font-latin text-[11px] font-medium text-slate-400"
              >
                © {new Date().getFullYear()} STAKY Store — Demo Showcase
              </p>
            </motion.div>
          </footer>
        )}
      </div>
    </section>
  );
}
