import type { SiteConfig } from "@/types/config";

export function buildWhatsAppUrl(config: SiteConfig): string {
  const cleanNumber = config.orderSection.whatsappNumber.replace(/[^\d]/g, "");
  const message = config.orderSection.whatsappMessageTemplate
    .replaceAll("{productName}", config.product.name)
    .replaceAll("{price}", config.product.price)
    .replaceAll("{currency}", config.product.currency)
    .replaceAll("{businessName}", config.business.name);

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
