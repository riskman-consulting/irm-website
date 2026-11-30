/**
 * Brand marks. Every logo on the site is rendered from this file, so swapping
 * one is a one-file change.
 * - RiskMan GRC: official mark (public/brand/riskman-mark.svg).
 * - IRM Engage: name only ("IRM" in sage green), no icon.
 * - IRM Innovations mark: placeholder redrawn from the design PDF.
 *   TODO(brand): replace with the official SVG (requested from the functional
 *   team); also regenerate src/app/icon.svg from the new IRM mark.
 */
import Image from "next/image";

import { cn } from "@/client/lib/cn";

/** IRM Innovations mark: four rounded squares. */
export function IrmMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={cn("size-5", className)} aria-hidden focusable="false">
      <rect x="0" y="0" width="9" height="9" rx="2.5" fill="var(--color-ink)" />
      <rect x="11" y="0" width="9" height="9" rx="2.5" fill="var(--color-engage-500)" />
      <rect x="0" y="11" width="9" height="9" rx="2.5" fill="var(--color-brand-yellow)" />
      <rect x="11" y="11" width="9" height="9" rx="2.5" fill="var(--color-ink)" />
    </svg>
  );
}

/** Header logo: mark + "IRM Innovations Inc". */
export function IrmLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <IrmMark />
      <IrmWordmark suffix=" Inc" />
    </span>
  );
}

/**
 * Text-only wordmark: "IRM Innovations" plus an optional suffix
 * (" Inc" in the header, ", Inc." in the footer, as in the designs).
 */
export function IrmWordmark({ suffix = "" }: { suffix?: string }) {
  return (
    <span className="text-[17px] leading-none tracking-[-0.02em] text-ink">
      <span className="font-extrabold">IRM</span>{" "}
      <span className="font-normal text-body">Innovations{suffix}</span>
    </span>
  );
}

type LogoSize = "md" | "lg";

const lockup: Record<LogoSize, { text: string; gap: string; bar: string; height: string }> = {
  md: { text: "text-lg", gap: "gap-2.5", bar: "h-5 translate-y-[3px]", height: "min-h-9" },
  lg: { text: "text-2xl", gap: "gap-3", bar: "h-6 translate-y-[4px]", height: "min-h-12" },
};

/**
 * IRM Engage logo: the name only, with "IRM" in the brand sage green.
 * Same height as the RiskMan lockup, so the two line up side by side.
 */
export function EngageLogo({ className, size = "md" }: { className?: string; size?: LogoSize }) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-bold tracking-[-0.02em] text-ink",
        lockup[size].text,
        lockup[size].height,
        className,
      )}
    >
      <span className="text-engage-irm">IRM</span>&nbsp;Engage
    </span>
  );
}

/**
 * Official RiskMan "rM" mark (public/brand/riskman-mark.svg, unmodified).
 * The file has built-in padding, so it is shown slightly larger than the other
 * icons to keep the frame the same visual size.
 */
const riskmanMarkPx: Record<LogoSize, number> = { md: 36, lg: 48 };

/** RiskMan GRC lockup: official "rM" mark + "RiskMan | GRC". */
export function RiskManLogo({ className, size = "md" }: { className?: string; size?: LogoSize }) {
  const px = riskmanMarkPx[size];
  return (
    <span className={cn("inline-flex items-center", lockup[size].gap, className)}>
      {/* Decorative: the product name is in the text beside it. SVG is served as-is (unoptimized). */}
      <Image
        src="/brand/riskman-mark.svg"
        alt=""
        aria-hidden
        width={px}
        height={px}
        unoptimized
        className="shrink-0"
        style={{ width: px, height: px }}
      />
      <span className={cn("font-bold tracking-[-0.02em] text-riskman-blue", lockup[size].text)}>
        Risk<span className="text-riskman-400">M</span>an
        <span
          aria-hidden
          className={cn("mx-1.5 inline-block w-[2px] bg-riskman-400", lockup[size].bar)}
        />
        <span className="sr-only"> </span>GRC
      </span>
    </span>
  );
}
