/**
 * Product data shared by every page (Home, Products, Contact).
 * Written once here so names, features and modules never drift.
 */

export type ProductKey = "engage" | "riskman";

export type Feature = {
  title: string;
  description: string;
  /** AI features are highlighted in the NexGen coral colour. */
  ai?: boolean;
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
  features: [
    {
      title: "Client Management",
      description: "Every client, contact and engagement in one record.",
    },
    { title: "Engagement Profile", description: "Scope, team, dates and status for each job." },
    { title: "Client Upload Site", description: "A secure place for clients to send documents." },
    { title: "Signing Privileges", description: "Control who can sign off, and on what." },
    {
      title: "AI Internal Review",
      description: "An AI second look before work goes out the door.",
      ai: true,
    },
    { title: "Library", description: "Templates and firm documents, kept in one place." },
    { title: "Lockdown", description: "Lock finished engagements to protect the record." },
    { title: "Retention", description: "Track retention periods for archived work." },
  ] satisfies Feature[],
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
  // TODO(content): replace with the real one-line description.
  summary: "The next generation of IRM Engage. [One-line description of what NexGen.AI adds.]",
} as const;
