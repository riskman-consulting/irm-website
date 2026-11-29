/**
 * Home page copy. Product names, features and modules come from ./products.
 */
import { routes } from "@/shared/config/site";

import type { ProductKey } from "./products";

export const homeContent = {
  hero: {
    badgeTag: "New",
    badgeText: "IRM Engage NexGen.AI is coming June 2027",
    titleLines: ["Compliance software,", "sized to the job."],
    description:
      "Affordable workflow and compliance software for accounting firms and corporate teams — from a growing CPA practice to a multinational SOX issuer.",
    primaryCta: { label: "Book a demo", href: routes.contact },
    secondaryCta: { label: "Compare products", href: routes.compare },
  },

  chooser: {
    leftLabel: "Focused workflow",
    centerLabel: "Choose by complexity",
    rightLabel: "Enterprise-wide",
    engageCta: { label: "Explore IRM Engage", href: routes.engage },
    riskmanCta: { label: "Explore RiskMan GRC", href: routes.riskman },
  },

  whichFits: {
    eyebrow: "Which one fits",
    title: "Two products. One honest answer.",
    description:
      "Start where your work is today. If it grows more complex, we'll tell you when it's time to move up.",
    rows: [
      {
        title: "You run a CPA firm and manage client engagements",
        description:
          "Audit, tax and advisory work that needs intake, documents, sign-off and deadlines in order.",
        tags: [{ product: "engage", label: "IRM Engage" }],
      },
      {
        title: "You're a SOX issuer or a multinational company",
        description:
          "Enterprise risk, policies, internal audit and control testing across entities.",
        tags: [{ product: "riskman", label: "RiskMan GRC" }],
      },
      {
        title: "You're a CPA firm performing integrated audits",
        description:
          "Engagement workflow plus the control testing and SOX scoping integrated audits require.",
        tags: [
          { product: "engage", label: "Engage" },
          { product: "riskman", label: "RiskMan" },
        ],
      },
    ] satisfies {
      title: string;
      description: string;
      tags: { product: ProductKey; label: string }[];
    }[],
  },

  engageFeatures: {
    eyebrow: "IRM Engage",
    title: "Every engagement, under control.",
    link: { label: "See all Engage features", href: routes.engage },
  },

  riskmanModules: {
    eyebrow: "RiskMan GRC",
    title: "Eight modules. One connected platform.",
    description: "Complete visibility and connected governance for the entire GRC ecosystem.",
    link: { label: "Explore the modules", href: routes.riskman },
  },

  nexgen: {
    eyebrow: "Coming June 2027",
    cta: { label: "Get notified at launch", href: routes.notifyNexgen },
  },

  finalCta: {
    title: "See which platform fits your work.",
    description: "A 30-minute walkthrough, tailored to your firm or team.",
    cta: { label: "Book a demo", href: routes.contact },
  },
} as const;
