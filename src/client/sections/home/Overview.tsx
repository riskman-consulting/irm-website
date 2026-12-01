import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Container } from "@/client/components/Container";
import { ArrowRightIcon } from "@/client/components/icons";
import { cn } from "@/client/lib/cn";
import { delay, stagger } from "@/client/lib/motion";
import { homeContent } from "@/content/home";
import type { ProductKey } from "@/content/products";

/**
 * Home overview: two-line heading with a short note beside it, then a
 * two-column panel of equal height: what we offer and who we serve stacked on
 * the left; how we work (steps and a note) on a soft grey panel on the right.
 * Phones stack everything in that order.
 */
export function Overview() {
  const { overview } = homeContent;

  return (
    <section
      id="overview"
      aria-labelledby="overview-title"
      className="scroll-mt-20 pt-8 pb-20 md:pt-12 md:pb-28"
    >
      <Container>
        <div
          data-reveal="up"
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
        >
          <h2
            id="overview-title"
            className="text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-ink sm:text-5xl lg:text-[3.25rem]"
          >
            <span className="block">{overview.titleLines[0]}</span>
            <span className="block text-muted">{overview.titleLines[1]}</span>
          </h2>
          <p className="max-w-[360px] text-[17px] leading-relaxed text-body lg:mb-2">
            {overview.description}
          </p>
        </div>

        {/* Two columns of equal height: the grid stretches both to the taller one. */}
        <div className="mt-10 grid border-t-2 border-line-strong md:mt-12 md:grid-cols-2">
          <div className="flex flex-col">
            <Column
              order={0}
              dot="bg-ink"
              eyebrow={overview.offer.eyebrow}
              title={overview.offer.title}
            >
              <ul className="mt-6 divide-y divide-line">
                {overview.offer.products.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="group -mx-3 flex items-center gap-3 rounded-xl px-3 py-3.5 transition-colors hover:bg-surface"
                    >
                      <ProductIcon product={item.product} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] leading-tight font-semibold text-ink">
                          {item.name}
                        </span>
                        <span className="mt-0.5 block text-[13px] leading-snug text-body">
                          {item.description}
                        </span>
                      </span>
                      <ArrowRightIcon
                        className={cn(
                          "shrink-0 transition-transform duration-200 group-hover:translate-x-1",
                          arrowTone[item.product],
                        )}
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </Column>

            {/* Grows so the left column always ends level with the right one. */}
            <Column
              order={1}
              dot="bg-engage-500"
              eyebrow={overview.serve.eyebrow}
              title={overview.serve.title}
              className="flex-1"
            >
              <AudienceLine stops={overview.serve.stops} />
              <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-[13px] text-body">
                {overview.serve.rows.map((row) => (
                  <li key={row.audience} className="flex items-center justify-between gap-2">
                    <span className="font-medium text-ink">{row.audience}</span>
                    <span className="text-right text-muted">{row.focus}</span>
                  </li>
                ))}
              </ul>
            </Column>
          </div>

          <Column
            order={2}
            dot="bg-riskman-400"
            eyebrow={overview.work.eyebrow}
            title={overview.work.title}
            wideTitle
            className="flex flex-col bg-surface md:border-l-0"
          >
            <p className="mt-2 text-[15px] leading-relaxed text-body">
              {overview.work.description}
            </p>
            <Steps steps={overview.work.steps} />
            <p className="mt-6 rounded-xl border border-line bg-white px-4 py-3 text-[14px] leading-relaxed text-body">
              {overview.work.note}
            </p>
          </Column>
        </div>
      </Container>
    </section>
  );
}

const arrowTone: Record<ProductKey, string> = {
  engage: "text-engage-600",
  riskman: "text-riskman-600",
};

/** One panel block; blocks are divided by thin lines and share an outer border. */
function Column({
  order,
  dot,
  eyebrow,
  title,
  wideTitle = false,
  className,
  children,
}: {
  order: number;
  dot: string;
  eyebrow: string;
  title: string;
  /** Let the title use the full width (one line on large screens). */
  wideTitle?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      data-reveal="up"
      style={stagger(order, 120, 100)}
      className={cn("border-x border-b border-line px-6 py-7 sm:px-8", className)}
    >
      <p className="flex items-center gap-2 text-[13px] text-muted">
        <span aria-hidden className={cn("size-1.5 rounded-full", dot)} />
        {eyebrow}
      </p>
      <h3
        className={cn(
          "mt-3 text-xl leading-[1.25] font-bold tracking-[-0.015em] text-balance text-ink",
          !wideTitle && "max-w-[420px]",
        )}
      >
        {title}
      </h3>
      {children}
    </div>
  );
}

/** Small square product icons for the offer list. */
function ProductIcon({ product }: { product: ProductKey }) {
  if (product === "riskman") {
    return (
      <Image
        src="/brand/riskman-mark.svg"
        alt=""
        aria-hidden
        width={36}
        height={36}
        unoptimized
        className="size-9 shrink-0"
      />
    );
  }
  return (
    <span
      aria-hidden
      className="relative grid size-8 shrink-0 place-items-center rounded-lg bg-navy-800 text-[15px] font-extrabold text-engage-500"
    >
      E
      <span className="absolute right-1.5 bottom-1.5 size-1.5 rounded-full bg-nexgen-500" />
    </span>
  );
}

/** Green-to-yellow line with three stops, from small firms to multinationals. */
function AudienceLine({ stops }: { stops: readonly string[] }) {
  const ringTone = ["border-engage-500", "border-[#8fae4c]", "border-riskman-400"];

  return (
    <div className="mt-8">
      <div className="relative mx-2">
        <div
          aria-hidden
          className="absolute top-1/2 right-0 left-0 h-0.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-engage-500 to-riskman-400"
        />
        <ol className="relative flex justify-between">
          {stops.map((stop, index) => (
            <li key={stop} className="flex flex-col items-center">
              <span
                aria-hidden
                data-reveal="pop"
                style={delay(400 + index * 120)}
                className={cn("size-3 rounded-full border-2 bg-white", ringTone[index])}
              />
              <span className="sr-only">{stop}</span>
            </li>
          ))}
        </ol>
      </div>
      <div aria-hidden className="mt-3 flex justify-between text-xs font-medium text-ink">
        {stops.map((stop) => (
          <span key={stop}>{stop}</span>
        ))}
      </div>
    </div>
  );
}

/**
 * Numbered steps joined by a dashed line; the first one is active.
 * The steps share the panel's spare height evenly, so they spread out to fill
 * a tall column and close up on phones.
 */
function Steps({ steps }: { steps: readonly { title: string; description: string }[] }) {
  return (
    <ol className="mt-7 flex flex-1 flex-col">
      {steps.map((step, index) => (
        <li key={step.title} className="relative flex flex-1 gap-4 pb-7 last:flex-none last:pb-0">
          {index < steps.length - 1 && (
            <span
              aria-hidden
              className="absolute top-9 bottom-1.5 left-3.5 border-l border-dashed border-line-strong"
            />
          )}
          <span
            aria-hidden
            data-reveal="pop"
            style={delay(500 + index * 120)}
            className={cn(
              "grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold",
              index === 0
                ? "bg-engage-500 text-white ring-4 ring-engage-100"
                : "border border-line-strong bg-white text-ink",
            )}
          >
            {index + 1}
          </span>
          <div className="pt-0.5">
            <h4 className="text-[16px] leading-snug font-bold text-ink">{step.title}</h4>
            <p className="mt-1 text-[14px] leading-relaxed text-body">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
