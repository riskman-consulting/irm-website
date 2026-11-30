/**
 * Public, non-secret site configuration, safe to use on client and server.
 * Only NEXT_PUBLIC_* variables may be read here: they ship to the browser.
 */

/** Every internal link in one place, so URLs never drift between pages. */
export const routes = {
  home: "/",
  products: "/products",
  engage: "/products#engage",
  riskman: "/products#riskman",
  compare: "/products#compare",
  about: "/about",
  contact: "/contact",
  contactEngage: "/contact?product=engage",
  contactRiskman: "/contact?product=riskman",
  notifyNexgen: "/contact?notify=nexgen",
} as const;

export const mainNav = [
  { label: "Home", href: routes.home },
  { label: "Products", href: routes.products },
  { label: "About", href: routes.about },
  { label: "Contact", href: routes.contact },
] as const;

export const siteConfig = {
  name: "IRM Innovations, Inc.",
  shortName: "IRM Innovations",
  tagline: "Compliance software, sized to the job.",
  description:
    "Affordable workflow and compliance software for accounting firms and corporate teams — from a growing CPA practice to a multinational SOX issuer.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Cloudflare Turnstile public site key. Empty = no spam-check widget (local dev). */
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "",
  /** Year baked into the static HTML; browsers then show the live year. */
  copyrightYear: 2026,

  // TODO(content): replace placeholders with real contact details (requested from the functional team).
  contact: {
    supportEmail: "support@yourdomain.com",
    phone: "+1 (000) 000-0000",
    address: { street: "[Street address]", cityStateZip: "[City, State ZIP]" },
  },
} as const;
