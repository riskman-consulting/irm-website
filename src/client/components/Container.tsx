import type { ReactNode } from "react";

import { cn } from "@/client/lib/cn";

/** The centred content column: 1200px of content on desktop, with side gutters. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1264px] px-5 sm:px-8", className)}>{children}</div>
  );
}
