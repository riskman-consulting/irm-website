/**
 * Contact page copy and data.
 * Contact details (phone, address, support email) live in src/shared/config/site.ts.
 */

export const contactContent = {
  meta: {
    title: "Book a demo",
    description:
      "Book a 30-minute walkthrough of IRM Engage, RiskMan GRC, or both, shaped around how your firm or team works.",
  },

  intro: {
    title: "Book a demo.",
    description:
      "A 30-minute walkthrough of IRM Engage, RiskMan GRC, or both — shaped around how your firm or team works.",
    stepsTitle: "What happens next",
    steps: [
      { title: "We reply", detail: "to find a time that suits you." },
      { title: "A short call about your work", detail: "so we show you the right product." },
      { title: "A live, tailored demo", detail: "with time for your questions." },
    ],
    labels: { phone: "Phone", office: "Office", support: "Support" },
  },

  form: {
    firstName: "First name",
    lastName: "Last name",
    workEmail: "Work email",
    workEmailPlaceholder: "you@firm.com",
    company: "Firm or company",
    orgType: "Organisation type",
    interest: "Interested in",
    message: "Anything we should know?",
    optional: "(optional)",
    notifyNexgen: "Also tell me when IRM Engage NexGen.AI launches.",
    submit: "Request my demo",
    submitting: "Sending…",
    privacyNote: "We'll only use your details to arrange your demo.",
    success: {
      title: (firstName: string) => `Thanks, ${firstName}.`,
      body: "We've received your request and will reply to find a time that suits you.",
      note: "A confirmation is on its way to your inbox.",
    },
  },

  faq: {
    title: "Common questions",
    items: [
      {
        question: "How do I know which product is right for us?",
        answer:
          "If you're a CPA firm managing client engagements, start with IRM Engage. If you're a SOX issuer, a multinational, or a firm performing integrated audits, RiskMan GRC is built for you. The demo call is where we confirm it.",
      },
      {
        question: "When is IRM Engage NexGen.AI available?",
        answer: "NexGen.AI is planned for June 2027. IRM Engage SIMPLE is available now.",
      },
    ],
  },
} as const;
