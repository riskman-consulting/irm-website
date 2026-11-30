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
      "IRM Engage runs the day-to-day work of a CPA firm. RiskMan GRC handles governance, risk and controls for large, complex organisations. Compare them side by side.",
  },

  hero: {
    titleLines: ["Two platforms.", "Built around your work."],
    description: [
      "Bring client management, engagement workflows, document reviews and controls processes together with IRM Engage. Connect enterprise risk, internal controls, audit and controls with RiskMan GRC.",
      "Find the platform that fits the way your firm or organization works.",
    ],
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
    titleLines: [
      "Manage enterprise risks, internal controls, audits and remediation across entities and teams.",
    ],
    stats: [
      { value: String(riskman.modules.length), label: "connected modules" },
      { value: "1", label: "platform for audit, risk and controls" },
      { value: "0", label: "spreadsheets to reconcile" },
    ] satisfies Stat[],
    cta: { label: "Book a demo", href: routes.contactRiskman },
    screenshotsLabel: "RiskMan GRC screenshots",
  },

  compare: {
    title: "Compare IRM Engage and RiskMan GRC",
  },

  helpBanner: {
    title: "Not sure which one you need?",
    description: "Tell us how your firm or team works and we'll walk you through the right fit.",
    cta: { label: "Book a demo", href: routes.contact },
  },
} as const;
