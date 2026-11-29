import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/client/lib/cn";
import type { ProductKey } from "@/content/products";

/** White feature chip used inside product cards (not interactive). */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full bg-white px-3 py-1.5 text-[13px] leading-none font-medium text-ink shadow-[0_0_0_1px_rgb(14_26_51/0.05)]">
      {children}
    </li>
  );
}

const productTagTones: Record<ProductKey, string> = {
  engage: "bg-engage-100 text-engage-700 hover:bg-engage-200",
  riskman: "bg-riskman-100 text-riskman-700 hover:bg-riskman-200",
};

/** Tinted product tag that links to the product's section. */
export function ProductTag({
  product,
  href,
  children,
}: {
  product: ProductKey;
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors",
        productTagTones[product],
      )}
    >
      {children}
    </Link>
  );
}

/** Small white status pill, e.g. "● Available now" or "Enterprise". */
export function StatusPill({
  children,
  tone,
  dot = false,
}: {
  children: ReactNode;
  tone: ProductKey;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-medium",
        tone === "engage" ? "text-engage-700" : "text-riskman-700",
      )}
    >
      {dot && <span aria-hidden className="size-1.5 rounded-full bg-engage-500" />}
      {children}
    </span>
  );
}
