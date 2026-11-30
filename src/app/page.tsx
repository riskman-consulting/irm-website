import type { Metadata } from "next";

import { PageTransition } from "@/client/components/PageTransition";
import { JsonLd } from "@/client/components/JsonLd";
import { Footer } from "@/client/layout/Footer";
import { ControlCycle } from "@/client/sections/home/ControlCycle";
import { FinalCta } from "@/client/sections/home/FinalCta";
import { Hero } from "@/client/sections/home/Hero";
import { Overview } from "@/client/sections/home/Overview";
import { Platforms } from "@/client/sections/home/Platforms";
import { WhichOneFits } from "@/client/sections/home/WhichOneFits";
import { WhyUs } from "@/client/sections/home/WhyUs";
import { engage, riskman } from "@/content/products";
import { siteConfig } from "@/shared/config/site";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.shortName}: ${siteConfig.tagline}` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.shortName}: ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: "/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
    },
    ...[engage, riskman].map((product) => ({
      "@type": "SoftwareApplication",
      name: product.name,
      description: product.summary,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      publisher: { "@id": `${siteConfig.url}/#organization` },
    })),
  ],
};

export default function HomePage() {
  return (
    <PageTransition>
      <main id="main" className="flex-1">
        <Hero />
        <Overview />
        <Platforms />
        <ControlCycle />
        <WhyUs />
        <WhichOneFits />
        <FinalCta />
      </main>
      <Footer variant="full" />
      <JsonLd data={structuredData} />
    </PageTransition>
  );
}
