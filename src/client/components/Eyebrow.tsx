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

/**
 * Small uppercase label (Helvetica) shown above headings.
 * Use `as="h2"` when the label is itself the section's heading.
 */
export function Eyebrow({
  children,
  tone = "neutral",
  as: Tag = "p",
  id,
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  as?: "p" | "h2" | "span";
  id?: string;
  className?: string;
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "font-label text-[11px] leading-none font-normal tracking-[0.16em] uppercase sm:text-xs",
        tones[tone],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
