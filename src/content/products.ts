/**
 * Product data shared by every page (Home, Products, Contact).
 * Written once here so names, features and modules never drift.
 */
import { routes } from "@/shared/config/site";

export type ProductKey = "engage" | "riskman";

export type Feature = {
  title: string;
  description: string;
  /** AI features are highlighted in the NexGen coral colour. */
  ai?: boolean;
  /** Shown in the 8-feature grid on the Home page. */
  onHome?: boolean;
};

export type Module = {
  title: string;
  /** Short uppercase category label, e.g. "RISK HEATMAP". */
  label: string;
  description: string;
  ai?: boolean;
};

export const engage = {
  key: "engage",
  name: "IRM Engage",
  status: "Available now",
  audience: "For CPA firms · Audit, tax & advisory",
  headline: "Every engagement, from client intake to deadline tracking.",
  summary:
    "One affordable platform that keeps clients, documents, sign-offs and retention under control.",
  highlights: [
    "Client Management",
    "Client Upload Site",
    "Signing Privileges",
    "AI Internal Review",
    "Retention",
  ],
  /** The single list of Engage features. Home shows the ones marked `onHome`. */
  features: [
    {
      title: "Client intake",
      description: "Bring new clients and engagements on board in a consistent way.",
    },
    {
      title: "Client Management",
      description: "Every client, contact and engagement in one record.",
      onHome: true,
    },
    {
      title: "Engagement Profile",
      description: "Scope, team, dates and status for each engagement.",
      onHome: true,
    },
    {
      title: "Client Upload Site",
      description: "A secure place for clients to send documents.",
      onHome: true,
    },
    {
      title: "Signing Privileges",
      description: "Control who can sign off, and on what.",
      onHome: true,
    },
    {
      title: "AI Internal Review",
      description: "An AI-assisted second look before work goes out.",
      ai: true,
      onHome: true,
    },
    {
      title: "Library",
      description: "Templates and firm documents, kept in one place.",
      onHome: true,
    },
    {
      title: "Lockdown",
      description: "Lock finished engagements to protect the record.",
      onHome: true,
    },
    {
      title: "Retention",
      description: "Track retention periods for archived work.",
      onHome: true,
    },
    {
      title: "Deadline tracking",
      description: "Filing and delivery dates, visible to the whole team.",
    },
  ] satisfies Feature[],
  /** "What's inside" on the Products page (the Home grid uses `features`). */
  whatsInside: [
    {
      title: "Client Onboarding",
      description: "Standardize onboarding for new clients and engagements.",
    },
    {
      title: "Client Management",
      description: "Manage client details, contacts, and related engagements in one place.",
    },
    {
      title: "Engagement Profile",
      description: "Define the scope, assign the team and track key dates and engagement status.",
    },
    {
      title: "Client Uploads",
      description: "Give clients a secure, dedicated space to upload engagement documents.",
    },
    {
      title: "Sign-off Privileges",
      description: "Control who can sign off, and on what.",
    },
    {
      title: "AI Internal Review",
      description: "Support internal reviews with AI-assisted checks before final sign-off.",
      ai: true,
    },
    {
      title: "Library",
      description: "Keep firm templates and reference documents organized and accessible.",
    },
    {
      title: "Lockdown",
      description:
        "Automatically lock completed engagements in line with applicable controls requirements.",
    },
    {
      title: "Retention",
      description:
        "Manage retention periods for archived engagements in line with applicable controls requirements.",
    },
    {
      title: "Deadline Tracking",
      description: "Track filing and delivery deadlines in one place to keep your team aligned.",
    },
  ] satisfies Feature[],
  plans: {
    simple: {
      name: "Engage SIMPLE",
      status: "Available now",
      includes: [
        "Client management and engagement profiles",
        "Secure client upload site",
        "Signing privileges, lockdown and retention",
        "Firm library and AI internal review",
      ],
      cta: { label: "Book a demo", href: routes.contactEngage },
    },
    nexgen: {
      name: "Engage NexGen.AI",
      status: "Planned for June 2027",
      description:
        "Building on Engage SIMPLE, NexGen.AI will expand AI assistance across engagement workflows, beyond internal review.",
      cta: { label: "Get notified at launch", href: routes.notifyNexgen },
    },
  },
} as const;

export const riskman = {
  key: "riskman",
  name: "RiskMan GRC",
  status: "Enterprise",
  audience: "For multinationals · SOX issuers · Integrated audits",
  headline: "Risks, internal controls and obligations in one place.",
  summary: "Eight connected modules for governance, risk and compliance at enterprise scale.",
  highlights: ["ERM", "Global SOX", "Internal Audit", "Control Testing", "GIAS"],
  modules: [
    {
      title: "ERM",
      label: "Risk heatmap",
      description: "Identify, assess and map enterprise risks on one heatmap.",
    },
    {
      title: "Policy & SOP",
      label: "Governance",
      description: "Keep policies and procedures current, owned and accessible.",
    },
    {
      title: "Internal Audit",
      label: "Audit universe",
      description: "Plan and run audits across the whole audit universe.",
    },
    {
      title: "Control Testing",
      label: "Core",
      description: "Document, test and evidence internal controls.",
    },
    {
      title: "Global SOX",
      label: "SOX scope",
      description: "Scope SOX across entities, locations and processes.",
    },
    {
      title: "GIAS",
      label: "IIA standards",
      description: "Align internal audit with the Global Internal Audit Standards.",
    },
    {
      title: "Remediation",
      label: "Action tracker",
      description: "Track findings to closure with owners and due dates.",
    },
    {
      title: "AI Capability",
      label: "AI",
      description: "AI assistance that works across all eight modules.",
      ai: true,
    },
  ] satisfies Module[],
} as const;

export const nexgen = {
  name: "IRM Engage NexGen.AI",
  launch: "June 2027",
} as const;

/** Side-by-side comparison (Products page). */
export const comparison: { label: string; engage: string; riskman: string }[] = [
  {
    label: "Best for",
    engage: "CPA firms — audit, tax and advisory",
    riskman: "Multinationals, SOX issuers, CPA firms doing integrated audits",
  },
  {
    label: "Workflow scope",
    engage: "Focused engagement workflow",
    riskman: "Enterprise-wide, multi-entity GRC",
  },
  {
    label: "Core capabilities",
    engage: "Client onboarding to deadline tracking",
    riskman: "Risks, internal controls and obligations",
  },
  {
    label: "Structure",
    engage: `${engage.features.length} core features`,
    riskman: `${riskman.modules.length} connected modules`,
  },
  {
    label: "AI",
    engage: "AI Internal Review",
    riskman: "AI Capability module",
  },
];

/**
 * Floating feature chips in the Home and Products heroes: four Engage
 * features on the left, four RiskMan modules on the right.
 */
export type HeroChipIcon =
  "sparkle" | "folder" | "upload" | "lock" | "shield" | "bank" | "clipboard" | "shieldCheck";

export type HeroChip = { label: string; product: ProductKey; icon: HeroChipIcon };

export const heroChips: { engage: HeroChip[]; riskman: HeroChip[] } = {
  engage: [
    { label: "AI Internal Review", product: "engage", icon: "sparkle" },
    { label: "Engagement Profile", product: "engage", icon: "folder" },
    { label: "Client Uploads", product: "engage", icon: "upload" },
    { label: "Lockdown", product: "engage", icon: "lock" },
  ],
  riskman: [
    { label: "Enterprise Risk", product: "riskman", icon: "shield" },
    { label: "Global SOX", product: "riskman", icon: "bank" },
    { label: "Internal Audit", product: "riskman", icon: "clipboard" },
    { label: "Control Testing", product: "riskman", icon: "shieldCheck" },
  ],
};
