import type { Metadata, Viewport } from "next";
import { Cairo, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/config/site.config";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  metadataBase: new URL(siteConfig.seo.siteUrl),
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url: siteConfig.seo.siteUrl,
    siteName: siteConfig.business.name,
    locale: "ar_MA",
    type: "website",
    images: [
      {
        url: siteConfig.product.heroImage.src,
        width: 1200,
        height: 1200,
        alt: siteConfig.product.heroImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [siteConfig.product.heroImage.src],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeVars = {
    "--staky-primary": siteConfig.theme.primary,
    "--staky-secondary": siteConfig.theme.secondary,
    "--staky-pink": siteConfig.theme.accentPink,
    "--staky-orange": siteConfig.theme.accentOrange,
    "--staky-yellow": siteConfig.theme.accentYellow,
    "--staky-bg": siteConfig.theme.background,
    "--staky-text": siteConfig.theme.textPrimary,
    "--staky-muted": siteConfig.theme.textSecondary,
  } as React.CSSProperties;

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${jakarta.variable}`}
      style={themeVars}
    >
      <body className="font-arabic antialiased selection:bg-purple-200 selection:text-purple-950">
        {children}
      </body>
    </html>
  );
}
