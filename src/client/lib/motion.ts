import type { CSSProperties } from "react";

/** Animation delay for one element (read by the CSS as `--d`). */
export function delay(ms: number): CSSProperties {
  return { ["--d" as string]: `${ms}ms` } as CSSProperties;
}

/** Delay for the n-th item of a list, so items appear one after another. */
export function stagger(index: number, step = 80, start = 0): CSSProperties {
  return delay(start + index * step);
}

/**
 * Inline script for <head>: turns scroll reveals on before the first paint,
 * but only when the browser supports them and the visitor allows motion.
 * Safety net: if the page's JavaScript hasn't started within 4 s, reveals are
 * switched off so content can never stay hidden.
 */
export const motionBootScript = `(function(){try{var d=document.documentElement;if(!("IntersectionObserver" in window)||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.setAttribute("data-anim","");setTimeout(function(){if(!window.__irmReveal)d.removeAttribute("data-anim")},4000)}catch(e){}})();`;
