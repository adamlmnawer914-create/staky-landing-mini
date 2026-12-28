import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        arabic: ["var(--font-cairo)", "Cairo", "system-ui", "sans-serif"],
        latin: ["var(--font-jakarta)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glass: "0 16px 48px -12px rgba(99, 63, 214, 0.12), 0 4px 16px -4px rgba(15, 23, 42, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
        "glass-hover": "0 24px 64px -12px rgba(124, 58, 237, 0.2), 0 8px 24px -6px rgba(236, 72, 153, 0.12), inset 0 1px 0 rgba(255, 255, 255, 1)",
        cta: "0 14px 36px -8px rgba(124, 58, 237, 0.42), 0 6px 18px -6px rgba(236, 72, 153, 0.28)",
        "cta-whatsapp": "0 16px 40px -8px rgba(16, 185, 129, 0.42), 0 6px 18px -6px rgba(5, 150, 105, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
