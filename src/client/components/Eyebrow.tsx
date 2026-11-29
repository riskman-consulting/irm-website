import type { ReactNode } from "react";

import { cn } from "@/client/lib/cn";

export type Tone = "neutral" | "engage" | "riskman" | "riskmanOnDark" | "nexgen";

const tones: Record<Tone, string> = {
  neutral: "text-muted",
  engage: "text-engage-600",
  riskman: "text-riskman-600",
  riskmanOnDark: "text-riskman-400",
  nexgen: "text-nexgen-600",
};

/** Small uppercase monospace label shown above headings. */
export function Eyebrow({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono text-[11px] leading-none tracking-[0.16em] uppercase sm:text-xs",
        tones[tone],
        className,
      )}
    >
      {children}
    </p>
  );
}
