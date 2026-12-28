import { LandingPageClient } from "@/components/LandingPageClient";
import { siteConfig } from "@/config/site.config";

export default function HomePage() {
  return <LandingPageClient config={siteConfig} />;
}
