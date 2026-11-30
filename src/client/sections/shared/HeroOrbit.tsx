import type { CSSProperties, ReactNode } from "react";

import { Container } from "@/client/components/Container";
import { cn } from "@/client/lib/cn";
import { delay } from "@/client/lib/motion";
import { engage, heroChips, riskman, type HeroChip, type HeroChipIcon } from "@/content/products";

/**
 * Hero shared by Home and Products: centred heading on a soft dotted
 * background. With `chips` (Products), floating feature chips sit around it
 * (Engage left, RiskMan right); without (Home), it is just the heading block.
 *
 * - Large screens (`hero:` breakpoint, 72rem = 1152px+): chips sit around the heading, joined to it by thin lines.
 *   Chips, lines, heading and text all scale together from one unit, `--u`
 *   (globals.css), so they keep the design's proportions at any width or zoom.
 * - Smaller screens: the same chips sit in a grid under the text, still floating.
 * - Load sequence: heading → text → buttons → lines draw in → chips pop in, then float.
 * - The chips are decorative (the products are described properly further down),
 *   so they are hidden from screen readers.
 */
export function HeroOrbit({
  titleId,
  titleLines,
  description,
  actions,
  chips = true,
}: {
  titleId: string;
  titleLines: readonly string[];
  /** One paragraph, or several (each shown as its own paragraph). */
  description: string | readonly string[];
  actions?: ReactNode;
  /** Show the floating feature chips (default). Home turns them off. */
  chips?: boolean;
}) {
  return (
    <section
      aria-labelledby={titleId}
      data-chips={chips ? "" : undefined}
      className="hero-orbit relative isolate overflow-hidden"
    >
      <div aria-hidden className="hero-backdrop absolute inset-0 -z-10" />

      {/* Large screens: chips around the heading */}
      {chips && (
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden hero:block">
          <svg
            className="absolute top-0 left-1/2 h-[calc(736*var(--u))] w-[calc(1600*var(--u))] -translate-x-1/2 overflow-visible"
            viewBox="-800 0 1600 736"
            fill="none"
          >
            {orbit.map(({ chip, x, y }, index) => (
              <line
                key={chip.label}
                x1={x}
                y1={y}
                x2={Math.sign(x) * LINE_END_X}
                y2={LINE_END_Y[index % 4]}
                pathLength={1}
                className="hero-line"
                style={delay(560 + (index % 4) * 70)}
              />
            ))}
          </svg>

          {orbit.map(({ chip, x, y }, index) => (
            <div
              key={chip.label}
              className="anim-pop absolute -translate-x-1/2 -translate-y-1/2"
              style={
                {
                  left: `calc(50% + ${x} * var(--u))`,
                  top: `calc(${y} * var(--u))`,
                  ...delay(760 + (index % 4) * 110 + (index >= 4 ? 55 : 0)),
                } as CSSProperties
              }
            >
              <FloatingChip chip={chip} index={index} />
            </div>
          ))}
        </div>
      )}

      <Container
        className={cn(
          "flex flex-col items-center text-center",
          chips
            ? "pt-14 pb-16 sm:pt-20 sm:pb-20 hero:min-h-[calc(736*var(--u))] hero:justify-center hero:py-12"
            : "pt-16 pb-16 sm:pt-24 md:pt-28 md:pb-24",
        )}
      >
        <h1
          id={titleId}
          className="hero-title text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.25rem]"
        >
          {titleLines.map((line, index) => (
            <span key={line} className="anim-rise block" style={delay(index * 110)}>
              {line}{" "}
            </span>
          ))}
        </h1>

        {(typeof description === "string" ? [description] : description).map((text, index) => (
          <p
            key={text}
            className={cn(
              "hero-text anim-fade max-w-[580px] text-lg leading-relaxed text-pretty text-body",
              index === 0 ? "mt-6" : "mt-3",
            )}
            style={delay(260 + titleLines.length * 40 + index * 80)}
          >
            {text}
          </p>
        ))}

        {actions && (
          <div
            className="anim-rise mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            style={delay(440)}
          >
            {actions}
          </div>
        )}

        {/* Phones and tablets: Engage chips in the left column, RiskMan in the right
            (one row each on tablets). */}
        {chips && (
          <ul
            aria-hidden
            className="mt-12 grid w-full max-w-[420px] grid-flow-col grid-cols-2 grid-rows-4 gap-3 md:max-w-[920px] md:grid-flow-row md:grid-cols-4 md:grid-rows-none hero:hidden"
          >
            {orbit.map(({ chip }, index) => (
              <li
                key={chip.label}
                className={cn("anim-pop flex", index >= 4 && "max-md:translate-y-5")}
                style={delay(600 + (index % 4) * 90 + (index >= 4 ? 45 : 0))}
              >
                <FloatingChip chip={chip} index={index} compact />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}

/* ---- Layout, measured from the design (design pixels; centre of the hero = 0) ---- */

/** Where every line meets the heading: x distance from centre, and y of each of the 4 lines. */
const LINE_END_X = 387;
const LINE_END_Y = [299, 360, 420, 481] as const;

/** Chip centres for the Engage side; RiskMan mirrors them on the right. */
const LEFT_SIDE = [
  { x: -556, y: 99 },
  { x: -674, y: 300 },
  { x: -658, y: 502 },
  { x: -556, y: 682 },
] as const;

const orbit = [
  ...heroChips.engage.map((chip, i) => ({ chip, ...LEFT_SIDE[i % 4]! })),
  ...heroChips.riskman.map((chip, i) => ({
    chip,
    x: -LEFT_SIDE[i % 4]!.x,
    y: LEFT_SIDE[i % 4]!.y,
  })),
];

/* ---- Chip ---- */

const productName = { engage: engage.name, riskman: riskman.name } as const;

const iconTile = {
  engage: "bg-engage-100 text-engage-600",
  riskman: "bg-riskman-100 text-riskman-600",
} as const;

/** Each chip floats at its own pace and starts at a different point, so they never move in sync. */
function FloatingChip({
  chip,
  index,
  compact = false,
}: {
  chip: HeroChip;
  index: number;
  compact?: boolean;
}) {
  const floatTiming = {
    ["--float-duration" as string]: `${5.4 + (index % 4) * 0.55 + (index >= 4 ? 0.3 : 0)}s`,
    ["--float-delay" as string]: `-${(index * 1.3) % 5}s`,
  } as CSSProperties;

  return (
    <span
      className={cn(
        "hero-float flex items-center gap-2.5 rounded-xl border border-line/80 bg-white text-left",
        "shadow-[0_10px_24px_-12px_rgb(14_26_51/0.22)]",
        compact ? "w-full py-2 pr-3 pl-2" : "py-2 pr-4 pl-2 whitespace-nowrap",
      )}
      style={floatTiming}
    >
      <span
        className={cn(
          "grid shrink-0 place-items-center rounded-lg",
          compact ? "size-8" : "size-9",
          iconTile[chip.product],
        )}
      >
        <ChipIcon name={chip.icon} />
      </span>
      <span className="min-w-0">
        <span
          className={cn(
            "block leading-tight font-semibold text-ink",
            compact ? "text-[13px]" : "text-[15px]",
          )}
        >
          {chip.label}
        </span>
        <span className="mt-0.5 block text-[10px] leading-tight font-medium tracking-[0.14em] text-muted uppercase">
          {productName[chip.product]}
        </span>
      </span>
    </span>
  );
}

/* ---- Icons (simple line icons, drawn for this site) ---- */

const iconPaths: Record<HeroChipIcon, ReactNode> = {
  sparkle: (
    <path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3M6 6l2.1 2.1M15.9 15.9 18 18M6 18l2.1-2.1M15.9 8.1 18 6" />
  ),
  folder: (
    <path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z" />
  ),
  upload: <path d="M12 15.5v-10M7.5 10 12 5.5l4.5 4.5M5 19h14" />,
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </>
  ),
  shield: <path d="M12 3.5 19 6v5.5c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6z" />,
  bank: <path d="M3.5 9 12 4.5 20.5 9zM5 20h14M6.5 11.5v6M10 11.5v6M14 11.5v6M17.5 11.5v6" />,
  clipboard: (
    <>
      <rect x="5.5" y="4.5" width="13" height="16" rx="2" />
      <path d="M9.5 3.5h5v2.5h-5zM9.5 13l2 2 3.5-4" />
    </>
  ),
  shieldCheck: <path d="M12 3.5 19 6v5.5c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6zM9 12l2 2 4-4" />,
};

function ChipIcon({ name }: { name: HeroChipIcon }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[17px]"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      {iconPaths[name]}
    </svg>
  );
}
