import type { Metadata } from "next";

import { PageTransition } from "@/client/components/PageTransition";
import { Footer } from "@/client/layout/Footer";
import { CompareTable } from "@/client/sections/products/CompareTable";
import { EngageSection } from "@/client/sections/products/EngageSection";
import { HelpBanner } from "@/client/sections/products/HelpBanner";
import { ProductsHero } from "@/client/sections/products/ProductsHero";
import { RiskManSection } from "@/client/sections/products/RiskManSection";
import { productsPageContent } from "@/content/products-page";

const { meta } = productsPageContent;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/products" },
  openGraph: { title: meta.title, description: meta.description, url: "/products" },
};

export default function ProductsPage() {
  return (
    <PageTransition>
      <main id="main" className="flex-1">
        <ProductsHero />
        <EngageSection />
        <RiskManSection />
        <CompareTable />
        <HelpBanner />
      </main>
      <Footer variant="compact" />
    </PageTransition>
  );
}
