import type { Metadata } from "next";

import { PageTransition } from "@/client/components/PageTransition";
import { Footer } from "@/client/layout/Footer";
import { AboutHero } from "@/client/sections/about/AboutHero";
import { Leadership } from "@/client/sections/about/Leadership";
import { Milestones } from "@/client/sections/about/Milestones";
import { OurStory } from "@/client/sections/about/OurStory";
import { Values } from "@/client/sections/about/Values";
import { CenteredCta } from "@/client/sections/shared/CenteredCta";
import { aboutContent } from "@/content/about";

const { meta, cta } = aboutContent;

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: "/about" },
  openGraph: { title: meta.title, description: meta.description, url: "/about" },
};

export default function AboutPage() {
  return (
    <PageTransition>
      <main id="main" className="flex-1">
        <AboutHero />
        <OurStory />
        <Values />
        <Milestones />
        <Leadership />
        <CenteredCta
          id="about-cta-title"
          title={cta.title}
          cta={cta.button}
          titleClassName="max-w-[900px]"
        />
      </main>
      <Footer variant="compact" />
    </PageTransition>
  );
}
