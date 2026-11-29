/**
 * Public, non-secret site configuration, safe to use on client and server.
 * Only NEXT_PUBLIC_* variables may be read here: they ship to the browser.
 */
export const siteConfig = {
  name: "IRM Innovations, Inc.",
  description: "IRM Innovations, Inc. — makers of IRM Engage and RiskMan GRC.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  products: {
    engage: { name: "IRM Engage" },
    grc: { name: "RiskMan GRC" },
  },
} as const;
