import Link from "next/link";

import { Container } from "@/client/components/Container";
import { ArrowRightIcon } from "@/client/components/icons";
import { cn } from "@/client/lib/cn";
import { stagger } from "@/client/lib/motion";
import { homeContent } from "@/content/home";
import type { ProductKey } from "@/content/products";
import { routes } from "@/shared/config/site";

const productHref: Record<ProductKey, string> = {
  engage: routes.engage,
  riskman: routes.riskman,
};

const productTone: Record<ProductKey, string> = {
  engage: "text-engage-700 hover:text-engage-600",
  riskman: "text-riskman-600 hover:text-riskman-700",
};

/**
 * Sticky left heading beside spacious, open editorial rows (no cards or grids),
 * matching each team profile to IRM Engage, RiskMan GRC, or both.
 */
export function WhichOneFits() {
  const { whichFits } = homeContent;

  return (
    <section aria-labelledby="which-fits-title" className="bg-surface py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.55fr] lg:items-start lg:gap-16">
        <div data-reveal="up" className="lg:sticky lg:top-28">
          <h2
            id="which-fits-title"
            className="text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-ink sm:text-5xl lg:text-[3.25rem]"
          >
            {whichFits.title}
          </h2>
          <p className="mt-5 max-w-[380px] text-[17px] leading-relaxed text-body">
            {whichFits.description}
          </p>
          <Link
            href={routes.compare}
            className="group mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink hover:text-engage-700"
          >
            Compare both platforms
            <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <ol className="divide-y divide-line border-t-2 border-b border-t-line-strong border-b-line">
          {whichFits.rows.map((row, index) => (
            <li
              key={row.title}
              data-reveal="up"
              style={stagger(index, 110, 80)}
              className="group flex flex-col gap-5 py-8 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:py-9"
            >
              <div className="flex items-start gap-5 sm:gap-6">
                <span className="pt-1 font-label text-xs tracking-[0.14em] text-muted tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl leading-snug font-bold tracking-[-0.015em] text-ink">
                    {row.title}
                  </h3>
                  <p className="mt-2 max-w-[440px] text-[15px] leading-relaxed text-body">
                    {row.description}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2 pl-9 sm:pt-0.5 sm:pl-0">
                {row.tags.map((tag) => (
                  <Link
                    key={tag.label}
                    href={productHref[tag.product]}
                    className={cn(
                      "group/link inline-flex items-center gap-1.5 text-[15px] font-semibold whitespace-nowrap",
                      productTone[tag.product],
                    )}
                  >
                    {tag.label}
                    <ArrowRightIcon className="transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
