/**
 * Products page copy. Product data (plans, features, modules, comparison)
 * comes from ./products.
 */
import { routes } from "@/shared/config/site";

export const productsPageContent = {
  meta: {
    title: "Products",
    description:
      "IRM Engage runs the day-to-day work of a CPA firm. RiskMan GRC handles governance, risk and compliance for large, complex organisations. Compare them side by side.",
  },

  hero: {
    titleLines: ["Two platforms, built for", "different jobs."],
    description:
      "IRM Engage runs the day-to-day work of a CPA firm. RiskMan GRC handles governance, risk and compliance for large, complex organisations.",
    links: {
      engage: { label: "IRM Engage", href: routes.engage },
      riskman: { label: "RiskMan GRC", href: routes.riskman },
      compare: { label: "Compare side by side", href: routes.compare },
    },
  },

  engageSection: {
    titleLines: ["Built for CPA firms.", "Every engagement, under control."],
    description:
      "One affordable platform for audit, tax and advisory work — from client intake to deadline tracking.",
    whatsInsideTitle: "What's inside",
  },

  riskmanSection: {
    titleLines: ["Governance, risk & compliance for", "large companies."],
    builtForLabel: "Built for",
    closing: "One platform, complete visibility, connected governance.",
    cta: { label: "Book a RiskMan demo", href: routes.contactRiskman },
  },

  compare: {
    title: "Side by side.",
  },

  helpBanner: {
    title: "Not sure which one you need?",
    description: "Tell us how your firm or team works and we'll walk you through the right fit.",
    cta: { label: "Book a demo", href: routes.contact },
  },
} as const;
