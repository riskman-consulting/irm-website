/**
 * Brand marks, redrawn from the design PDF as placeholders.
 * TODO(brand): swap for the official SVG files when available. Every logo
 * on the site is rendered from this file, so it is a one-file change.
 */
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
    <span className="text-[17px] leading-none tracking-[-0.03em] text-ink">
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

/** IRM Engage lockup: icon + name. */
export function EngageLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <EngageIcon />
      <span className="text-lg font-bold tracking-[-0.03em] text-ink">IRM Engage</span>
    </span>
  );
}

/** RiskMan GRC lockup: gold-framed "rM" box + "RiskMan | GRC". */
export function RiskManLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden focusable="false">
        <rect x="1" y="1" width="30" height="30" rx="2" fill="#fff" />
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="2"
          fill="none"
          stroke="var(--color-riskman-400)"
          strokeWidth="2"
        />
        <text
          x="16"
          y="21"
          textAnchor="middle"
          fontSize="13"
          fontWeight="800"
          fontStyle="italic"
          fill="var(--color-riskman-blue)"
          fontFamily="var(--font-inter), sans-serif"
        >
          rM
        </text>
      </svg>
      <span className="text-lg font-bold tracking-[-0.03em] text-riskman-blue">
        Risk<span className="text-riskman-400">M</span>an
        <span
          aria-hidden
          className="mx-1.5 inline-block h-5 w-[2px] translate-y-[3px] bg-riskman-400"
        />
        <span className="sr-only"> </span>GRC
      </span>
    </span>
  );
}
