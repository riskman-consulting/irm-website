"use client";

import Image, { type StaticImageData } from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent,
  type ReactNode,
} from "react";

import { cn } from "@/client/lib/cn";

export type Screenshot = { src: StaticImageData; alt: string };

/** Time each screenshot stays in front while the carousel plays. */
const ROTATE_MS = 2500;
/** Minimum sideways drag (px) that counts as a swipe. */
const SWIPE_PX = 40;

const tones = {
  engage: { dot: "bg-engage-500" },
  riskman: { dot: "bg-riskman-400" },
} as const;

/**
 * Product screenshots stacked like cards: one in front, the others behind.
 *
 * - "cascade" (IRM Engage): back cards sit up-left and down-right; screenshots
 *   glide diagonally from one position to the next.
 * - "fan" (RiskMan GRC): back cards sit level on either side; the new front
 *   screenshot lifts forward as it arrives.
 *
 * Plays on its own while on screen. Pauses on hover/focus; stops for good once
 * the visitor picks a screenshot (dots or swipe). Never plays with reduced
 * motion. Phones show only the front screenshot. Layout and motion live in
 * globals.css (`.stack`).
 */
export function ScreenshotStack({
  slides,
  label,
  tone,
  layout,
}: {
  slides: readonly Screenshot[];
  label: string;
  tone: keyof typeof tones;
  layout: "cascade" | "fan";
}) {
  const count = slides.length;
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);

  // Only play while the carousel is on screen.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(Boolean(entry?.isIntersecting)),
      { threshold: 0.35 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const playing = !stopped && !paused && onScreen && !reducedMotion && count > 1;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % count), ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [playing, count]);

  /** A visitor's own choice always wins: show it and stop playing. */
  const choose = useCallback(
    (index: number) => {
      setStopped(true);
      setActive(((index % count) + count) % count);
    },
    [count],
  );

  const onPointerDown = (event: PointerEvent) => {
    swipeStart.current = event.clientX;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) >= SWIPE_PX) choose(active + (distance < 0 ? 1 : -1));
  };

  return (
    <div
      ref={rootRef}
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        data-reveal="fade"
        data-layout={layout}
        className="stack relative touch-pan-y select-none"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipeStart.current = null)}
      >
        {slides.map((slide, index) => {
          const slot = (index - active + count) % count;
          return (
            <div
              key={slide.alt}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
              aria-hidden={slot !== 0}
              data-slot={slot}
              className="stack-card"
            >
              <div className="stack-face">
                <BrowserFrame>
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 92vw"
                    className="object-cover object-left-top"
                    draggable={false}
                  />
                </BrowserFrame>
              </div>
            </div>
          );
        })}
      </div>

      {count > 1 && (
        <div className="mt-5 flex justify-center sm:mt-7">
          {slides.map((slide, index) => (
            <button
              key={slide.alt}
              type="button"
              onClick={() => choose(index)}
              aria-label={`Show screenshot ${index + 1} of ${count}: ${slide.alt}`}
              aria-current={index === active ? "true" : undefined}
              className="group grid h-6 place-items-center px-1"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all duration-500 ease-out",
                  index === active
                    ? cn("w-5", tones[tone].dot)
                    : "w-1.5 bg-line-strong group-hover:bg-muted",
                )}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** Window chrome around a screenshot (three dots), so the image itself stays clean. */
export function BrowserFrame({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[0_28px_60px_-28px_rgb(14_26_51/0.38)]">
      <div className="flex h-7 items-center gap-1.5 border-b border-line bg-surface px-3">
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
      </div>
      <div className="relative aspect-[2/1] bg-surface">{children}</div>
    </div>
  );
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}
