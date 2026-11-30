import { ViewTransition, type ReactNode } from "react";

/**
 * Wraps a page's content so navigating between pages crossfades and the new
 * page rises gently into place (styles: "page transitions" in globals.css).
 * Used in each page.tsx, not the layout: layouts persist, so enter/exit
 * would never fire there. Browsers without View Transitions switch instantly.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
