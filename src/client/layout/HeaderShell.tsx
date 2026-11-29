"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The header's outer element. Sets `data-scrolled` once the page is scrolled,
 * which the header styles use to add a soft shadow and become slightly shorter.
 * Writes the attribute directly (no React state), throttled to animation frames.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      ref.current?.setAttribute("data-scrolled", String(window.scrollY > 12));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      ref={ref}
      data-scrolled="false"
      style={{ viewTransitionName: "site-header" }}
      className="group/header fixed inset-x-0 top-0 z-50 border-b border-line bg-white/85 backdrop-blur-md transition-shadow duration-300 data-[scrolled=true]:shadow-[0_6px_24px_-12px_rgb(14_26_51/0.18)] supports-[backdrop-filter]:bg-white/75"
    >
      {children}
    </header>
  );
}
