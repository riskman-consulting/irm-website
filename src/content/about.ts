/**
 * About page copy and data.
 * TODO(content): every value in [square brackets] is a placeholder (requested from the
 * functional team): founding year and city / state, leaders' names, titles, photos, LinkedIn.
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
      "IRM Innovations builds affordable workflow and compliance software for accounting firms and corporate teams, sized to the work.",
  },

  hero: {
    titleLines: ["Serious compliance", "software shouldn't need", "an enterprise budget."],
    description:
      "We build affordable workflow and compliance software for accounting firms and corporate teams — and we size it to the work, not the other way round.",
  },

  story: {
    title: "Our story",
    paragraphs: [
      [
        { text: "IRM Innovations builds two products. " },
        { text: "IRM Engage", strong: true, href: routes.engage },
        {
          text: " gives CPA firms one affordable place to run every engagement, from client intake to deadline tracking. ",
        },
        { text: "RiskMan GRC", strong: true, href: routes.riskman },
        {
          text: " brings risks, internal controls and obligations together for multinationals, SOX issuers and firms performing integrated audits.",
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
        label: "[YEAR]",
        tone: "past",
        title: "IRM Innovations founded",
        description: "[City, State]",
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
    title: "Leadership",
    people: [
      { name: "[Name]", title: "[Founder & CEO]" },
      { name: "[Name]", title: "[Title]" },
      { name: "[Name]", title: "[Title]" },
      { name: "[Name]", title: "[Title]" },
    ] satisfies Leader[],
  },

  cta: {
    title: "Let's talk about your engagements.",
    button: { label: "Book a demo", href: routes.contact },
  },
} as const;
