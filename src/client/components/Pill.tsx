import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/client/lib/cn";
import type { ProductKey } from "@/content/products";

/**
 * White feature chip used inside product cards (not interactive).
 * Pass `revealStyle` (a delay from lib/motion) to fade it in on scroll.
 */
export function Chip({
  children,
  revealStyle,
}: {
  children: ReactNode;
  revealStyle?: CSSProperties;
}) {
  return (
    <li
      data-reveal={revealStyle ? "up" : undefined}
      style={revealStyle}
      className="rounded-full bg-white px-3 py-1.5 text-[13px] leading-none font-medium text-ink shadow-[0_0_0_1px_rgb(14_26_51/0.05)]"
    >
      {children}
    </li>
  );
}

type TagTone = ProductKey | "neutral";

const tagTones: Record<TagTone, string> = {
  engage: "bg-engage-100 text-engage-700 hover:bg-engage-200",
  riskman: "bg-riskman-100 text-riskman-700 hover:bg-riskman-200",
  neutral: "border border-line-strong bg-white text-ink hover:border-ink",
};

const tagSizes = {
  md: "px-3.5 py-1.5 text-sm",
  lg: "h-11 px-5 text-[15px]",
};

/** Tinted pill link, e.g. a product tag that jumps to the product's section. */
export function ProductTag({
  product,
  href,
  size = "md",
  children,
}: {
  product: TagTone;
  href: string;
  size?: keyof typeof tagSizes;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center rounded-full font-medium whitespace-nowrap",
        "transition-[color,background-color,border-color,transform] duration-200 ease-out hover:-translate-y-px active:scale-[0.97]",
        tagSizes[size],
        tagTones[product],
      )}
    >
      {children}
    </Link>
  );
}

type StatusTone = ProductKey | "nexgen";

const statusText: Record<StatusTone, string> = {
  engage: "text-engage-700",
  riskman: "text-riskman-700",
  nexgen: "text-nexgen-600",
};

const statusTint: Record<StatusTone, string> = {
  engage: "bg-engage-100",
  riskman: "bg-riskman-100",
  nexgen: "bg-nexgen-100",
};

/**
 * Small status pill, e.g. "● Available now", "Enterprise", "Coming June 2027".
 * `surface="white"` for tinted backgrounds, `surface="tint"` for white cards.
 */
export function StatusPill({
  children,
  tone,
  dot = false,
  surface = "white",
}: {
  children: ReactNode;
  tone: StatusTone;
  dot?: boolean;
  surface?: "white" | "tint";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap",
        statusText[tone],
        surface === "white" ? "bg-white" : statusTint[tone],
      )}
    >
      {dot && <span aria-hidden className="size-1.5 rounded-full bg-engage-500" />}
      {children}
    </span>
  );
}
