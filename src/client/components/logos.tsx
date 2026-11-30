/**
 * Brand marks. Every logo on the site is rendered from this file, so swapping
 * one is a one-file change.
 * - RiskMan GRC: official mark (public/brand/riskman-mark.svg).
 * - IRM Innovations mark and IRM Engage icon: placeholders redrawn from the design PDF.
 *   TODO(brand): replace with the official SVGs (requested from the functional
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

/** Header logo: mark + "IRM Innovations". */
export function IrmLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <IrmMark />
      <IrmWordmark />
    </span>
  );
}

/** Text-only wordmark: "IRM Innovations" (optionally ", Inc."). */
export function IrmWordmark({ withInc = false }: { withInc?: boolean }) {
  return (
    <span className="text-[17px] leading-none tracking-[-0.02em] text-ink">
      <span className="font-extrabold">IRM</span>{" "}
      <span className="font-normal text-body">Innovations{withInc && ", Inc."}</span>
    </span>
  );
}

/** IRM Engage app icon: navy tile, teal "E", coral dot. */
export function EngageIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden focusable="false">
      <rect width="32" height="32" rx="7" fill="var(--color-engage-tile)" />
      <path d="M10.5 9h10v3h-6.5v2.6h5.8v3H14V20h6.5v3h-10z" fill="var(--color-engage-500)" />
      <circle cx="23.2" cy="23.4" r="2.6" fill="var(--color-nexgen-500)" />
    </svg>
  );
}

type LogoSize = "md" | "lg";

const lockup: Record<LogoSize, { icon: string; text: string; gap: string; bar: string }> = {
  md: { icon: "size-8", text: "text-lg", gap: "gap-2.5", bar: "h-5 translate-y-[3px]" },
  lg: { icon: "size-11", text: "text-2xl", gap: "gap-3", bar: "h-6 translate-y-[4px]" },
};

/** IRM Engage lockup: icon + name. */
export function EngageLogo({ className, size = "md" }: { className?: string; size?: LogoSize }) {
  return (
    <span className={cn("inline-flex items-center", lockup[size].gap, className)}>
      <EngageIcon className={lockup[size].icon} />
      <span className={cn("font-bold tracking-[-0.02em] text-ink", lockup[size].text)}>
        IRM Engage
      </span>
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
