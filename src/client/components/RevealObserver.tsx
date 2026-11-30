"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    __irmReveal?: boolean;
  }
}

/**
 * Marks `[data-reveal]` elements as shown (`data-shown`) when they scroll into
 * view. Each element animates once. Re-scans after every page navigation.
 * Mounted once in the root layout; renders nothing.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    window.__irmReveal = true;
    const root = document.documentElement;
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])");

    // Reveals switched off (reduced motion / no support): just show everything.
    if (!root.hasAttribute("data-anim")) {
      elements.forEach((element) => element.setAttribute("data-shown", ""));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-shown", "");
            observer.unobserve(entry.target);
          }
        }
      },
      // threshold 0 so even very tall elements reveal; trigger a little before the bottom edge.
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
