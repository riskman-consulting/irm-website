/**
 * About page copy and data.
 * TODO(content): every value in [square brackets] is a placeholder (requested from the
 * functional team): team titles, the remaining photos, LinkedIn.
 */
import { routes } from "@/shared/config/site";

/** A run of text; `href` makes it a bold link, `strong` makes it bold. */
export type TextSegment = { text: string; strong?: boolean; href?: string };

export type MilestoneTone = "past" | "now" | "future";

export type Leader = {
  name: string;
  title: string;
  /** Path under /public, e.g. "/team/jane-doe.jpg". Shows a placeholder when empty. */
  photo?: string;
  /** Full LinkedIn profile URL. The link is shown only when provided. */
  linkedin?: string;
};

export const aboutContent = {
  meta: {
    title: "About",
    description:
      "IRM Innovations offers affordable workflow and controls software for accounting firms and corporate teams, sized to the work.",
  },

  hero: {
    titleLines: ["Serious controls", "software shouldn't need", "an enterprise budget."],
    description:
      "We offer affordable workflow and controls software for accounting firms and corporate teams. Technology that adapts to the business.",
  },

  story: {
    title: "Our story",
    paragraphs: [
      [
        { text: "IRM Innovations offers two products. " },
        { text: "IRM Engage", strong: true, href: routes.engage },
        {
          text: " gives CPA firms one affordable place to run every engagement, from client onboarding to deadline tracking. ",
        },
        { text: "RiskMan GRC", strong: true, href: routes.riskman },
        {
          text: " brings enterprise risk, internal controls and audit for multinationals, SOX issuers and firms performing integrated audits.",
        },
      ],
    ] satisfies TextSegment[][],
  },

  values: {
    title: "What we hold to",
    items: [
      {
        title: "Right-sized",
        description:
          "A focused tool for focused work, a connected platform for complex work. We'll point you to the one you need.",
      },
      {
        title: "Affordable",
        description:
          "Pricing that a growing firm can plan around, without giving up the controls an auditor expects.",
      },
      {
        title: "Under control",
        description:
          "Sign-off rights, lockdown, retention and audit trails are part of the product, not add-ons.",
      },
    ],
  },

  milestones: {
    title: "Milestones",
    items: [
      {
        label: "2026",
        tone: "past",
        title: "IRM Innovations founded",
        description: "Boca Raton, Florida",
      },
      {
        label: "Now",
        tone: "now",
        title: "IRM Engage SIMPLE",
        description: "Available to CPA firms today.",
      },
      {
        label: "June 2027",
        tone: "future",
        title: "IRM Engage NexGen.AI",
        description: "The next generation of Engage.",
      },
    ] satisfies { label: string; tone: MilestoneTone; title: string; description: string }[],
  },

  leadership: {
    title: "Team",
    people: [
      { name: "Cicely A. Parada Obreque", title: "[Title]", photo: "/team/cicely-parada.webp" },
      { name: "Arpit Garg", title: "[Title]", photo: "/team/arpit-garg.webp" },
      { name: "Prasen Pal", title: "[Title]", photo: "/team/prasen-pal.webp" },
      { name: "Artika Garg", title: "[Title]", photo: "/team/artika-garg.webp" },
    ] satisfies Leader[],
  },

  cta: {
    title: "Let's discuss your business needs.",
    button: { label: "Book a demo", href: routes.contact },
  },
} as const;
