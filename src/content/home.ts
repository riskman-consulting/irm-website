/**
 * Home page copy. Product names, features and modules come from ./products.
 */
import { routes } from "@/shared/config/site";

import type { ProductKey } from "./products";

export const homeContent = {
  hero: {
    titleLines: ["Risk Management,", "without the chaos."],
    description: "Affordable risk management software for accounting firms and corporate teams",
    primaryCta: { label: "Book a Demo", href: routes.contact },
    secondaryCta: { label: "How it works", href: "#overview" },
  },

  overview: {
    titleLines: ["Order for every engagement.", "Clarity for every risk."],
    description:
      "Affordable risk management software, sized to the work — not the other way round.",
    offer: {
      eyebrow: "What we offer",
      title: "Two platforms, one standard of control.",
      products: [
        {
          product: "engage",
          name: "IRM Engage",
          description: "Engagement workflow for CPA firms",
          href: routes.engage,
        },
        {
          product: "riskman",
          name: "RiskMan GRC",
          description: "Governance, risk & control at scale",
          href: routes.riskman,
        },
      ] satisfies { product: ProductKey; name: string; description: string; href: string }[],
    },
    serve: {
      eyebrow: "Who we serve",
      title: "From a growing CPA practice to a multinational SOX issuer.",
      stops: ["CPA firms", "SOX issuers", "Multinationals"],
      rows: [
        { audience: "CPA firms", focus: "Audit, tax & advisory" },
        { audience: "SOX issuers", focus: "Scoping & control testing" },
        { audience: "Multinationals", focus: "Multi-entity GRC & GIAS" },
      ],
    },
    work: {
      eyebrow: "How we work",
      title: "Choose what fits today. Scale when you're ready.",
      description:
        "Most firms begin with IRM Engage. When the work gets more complex, we'll help you move to RiskMan GRC.",
      steps: [
        {
          title: "Start with IRM Engage",
          description: "Manage clients, documents, sign-offs and deadlines in one place.",
        },
        {
          title: "Expand your scope",
          description: "Add control testing and SOX scoping when you take on integrated audits.",
        },
        {
          title: "Move to RiskMan GRC",
          description: "Run enterprise risk, internal audit and governance on one platform.",
        },
      ],
      note: "Your existing controls come with you, so there's nothing to rebuild.",
    },
  },

  controlCycle: {
    titleLine1: "Good controls don't happen",
    titleLine2Prefix: "by chance. ",
    titleLine2Accent: "They're designed.",
    description:
      "One continuous cycle for engagements, risks and controls — from first setup to a stronger next year.",
    steps: [
      {
        step: "Step 01",
        tone: "engage",
        icon: "build",
        title: "Build.",
        description:
          "Set up clients, engagements, risks and controls on one structured foundation.",
        tags: ["Client intake", "Risk & control library", "Policy & SOP"],
      },
      {
        step: "Step 02",
        tone: "engage",
        icon: "monitor",
        title: "Monitor.",
        description: "Track testing, sign-offs, tasks and deadlines as the work happens.",
        tags: ["Control testing", "My Tasks", "Deadline tracking"],
      },
      {
        step: "Step 03",
        tone: "riskman",
        icon: "strengthen",
        title: "Strengthen.",
        description: "Close findings, lock the record and sharpen every cycle with AI review.",
        tags: ["Remediation", "Lockdown", "AI review"],
      },
    ] as const,
  },

  whyUs: {
    titleLines: ["Built for the work.", "Not the overhead."],
    description:
      "Software shaped by real audit, tax and GRC teams — without six-figure rollouts or shelfware.",
    reasons: [
      {
        number: "01",
        title: "Sized to your team",
        description:
          "Start with engagement workflow in Engage or deploy full enterprise GRC in RiskMan — without paying for modules you don't use.",
      },
      {
        number: "02",
        title: "Transparent pricing",
        description:
          "Predictable plans with no surprise seat tiers, mandatory consultants or multi-month implementation fees.",
      },
      {
        number: "03",
        title: "Auditor-grade rigor",
        description:
          "Immutable sign-offs, workpaper lockdown, GIAS-aligned audit trails and automated retention built in from day one.",
      },
      {
        number: "04",
        title: "Room to grow",
        description:
          "Begin where your practice is today and step up to multi-entity SOX and global risk management when the work demands it.",
      },
    ],
  },

  whichFits: {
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
          { product: "engage", label: "IRM Engage" },
          { product: "riskman", label: "RiskMan GRC" },
        ],
      },
    ] satisfies {
      title: string;
      description: string;
      tags: { product: ProductKey; label: string }[];
    }[],
  },

  platforms: {
    titlePrefix: "Introducing ",
    titleLines: ["two platforms,", "built for different jobs."],
    items: [
      {
        product: "engage",
        eyebrow: "FOR CPA FIRMS · AUDIT, TAX & ADVISORY",
        title: "Every engagement, from client intake to deadline tracking.",
        description:
          "One affordable platform that keeps clients, documents, sign-offs and retention under control.",
        highlights: [
          "Client management & upload site",
          "Signing privileges & lockdown",
          "AI internal review",
        ],
        cta: { label: "Explore", href: routes.engage },
      },
      {
        product: "riskman",
        eyebrow: "FOR MULTINATIONALS · SOX ISSUERS · INTEGRATED AUDITS",
        title: "Enterprise risk, controls and audit in one place.",
        description:
          "Eight connected modules for governance, risk and control at enterprise scale.",
        highlights: [
          "ERM, Global SOX & Control Testing",
          "Internal Audit aligned to GIAS",
          "Remediation tracking & AI",
        ],
        cta: { label: "Explore", href: routes.riskman },
      },
    ] satisfies {
      product: ProductKey;
      eyebrow: string;
      title: string;
      description: string;
      highlights: readonly string[];
      cta: { label: string; href: string };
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

  finalCta: {
    title: "See which platform fits your work.",
    description: "A 30-minute walkthrough, tailored to your firm or team.",
    cta: { label: "Book a demo", href: routes.contact },
  },
} as const;
