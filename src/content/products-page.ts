/**
 * Products page copy. Product data (plans, features, modules, comparison)
 * comes from ./products.
 */
import { routes } from "@/shared/config/site";

import { engage, nexgen, riskman } from "./products";

export type Stat = { value: string; label: string; tone?: "accent" };

/** "June 2027" → month and year, so the NexGen stat never drifts from the launch date. */
const [launchMonth = "", launchYear = ""] = nexgen.launch.split(" ");

export const productsPageContent = {
  meta: {
    title: "Products",
    description:
      "IRM Engage runs the day-to-day work of a CPA firm. RiskMan GRC handles governance, risk and compliance for large, complex organisations. Compare them side by side.",
  },

  hero: {
    titleLines: ["Two platforms, built", "for different jobs."],
    description:
      "IRM Engage runs the day-to-day work of a CPA firm. RiskMan GRC handles governance, risk and compliance for large, complex organisations.",
  },

  engageSection: {
    titleLines: ["Built for CPA firms.", "Every engagement,", "under control."],
    stats: [
      { value: String(engage.features.length), label: "core features" },
      { value: "1", label: "platform from intake to deadline" },
      { value: launchYear, label: `NexGen.AI arrives in ${launchMonth}`, tone: "accent" },
    ] satisfies Stat[],
    cta: { label: "Book a demo", href: routes.contactEngage },
    screenshotsLabel: "IRM Engage screenshots",
    whatsInsideTitle: "What's inside",
  },

  riskmanSection: {
    titleLines: ["Governance, Risk &", "Control for large", "companies."],
    stats: [
      { value: String(riskman.modules.length), label: "connected modules" },
      { value: "1", label: "platform for audit, risk and compliance" },
      { value: "0", label: "spreadsheets to reconcile" },
    ] satisfies Stat[],
    cta: { label: "Book a demo", href: routes.contactRiskman },
    screenshotsLabel: "RiskMan GRC screenshots",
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
