import Image, { type StaticImageData } from "next/image";

import { ButtonLink } from "@/client/components/Button";
import { Container } from "@/client/components/Container";
import { Eyebrow } from "@/client/components/Eyebrow";
import { CheckIcon } from "@/client/components/icons";
import { EngageLogo, RiskManLogo } from "@/client/components/logos";
import { BrowserFrame } from "@/client/components/ScreenshotStack";
import { cn } from "@/client/lib/cn";
import { delay, stagger } from "@/client/lib/motion";
import { homeContent } from "@/content/home";
import type { ProductKey } from "@/content/products";

import engageDashboard from "@/client/assets/screens/engage-dashboard.png";
import riskmanInternalAudit from "@/client/assets/screens/riskman-internal-audit.png";

const productMeta: Record<
  ProductKey,
  {
    screenshot: StaticImageData;
    alt: string;
    checkTone: string;
  }
> = {
  engage: {
    screenshot: engageDashboard,
    alt: "IRM Engage senior staff dashboard",
    checkTone: "text-engage-600",
  },
  riskman: {
    screenshot: riskmanInternalAudit,
    alt: "RiskMan GRC internal audit plan with risk heat map",
    checkTone: "text-riskman-600",
  },
};

function ProductLogo({ product }: { product: ProductKey }) {
  return product === "engage" ? <EngageLogo size="md" /> : <RiskManLogo size="md" />;
}

/**
 * Centered two-platform introduction followed by alternating product showcases
 * (copy + checkmarks beside a framed product screenshot).
 */
export function Platforms() {
  const { platforms } = homeContent;

  return (
    <section aria-labelledby="platforms-title" className="pt-12 pb-16 md:pt-16 md:pb-24">
      <Container>
        <h2
          id="platforms-title"
          data-reveal="up"
          className="mx-auto max-w-[680px] text-center text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-ink sm:text-5xl lg:text-[3.25rem]"
        >
          <span className="block">
            <span className="font-normal text-muted">{platforms.titlePrefix}</span>
            {platforms.titleLines[0]}
          </span>
          <span className="block">{platforms.titleLines[1]}</span>
        </h2>

        <div className="mt-14 divide-y divide-line md:mt-20">
          {platforms.items.map((item, index) => {
            const meta = productMeta[item.product];
            const imageFirst = index % 2 === 1;

            return (
              <div
                key={item.product}
                className={cn(
                  "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
                  index === 0 ? "pb-16 md:pb-24" : "pt-16 md:pt-24",
                )}
              >
                <div data-reveal="up" className={cn(imageFirst && "lg:order-2")}>
                  <div className="flex items-center justify-between gap-4">
                    <ProductLogo product={item.product} />
                    <ButtonLink href={item.cta.href} variant="outline" size="sm" withArrow>
                      {item.cta.label}
                    </ButtonLink>
                  </div>

                  <Eyebrow tone={item.product} className="mt-5">
                    {item.eyebrow}
                  </Eyebrow>

                  <h3 className="mt-3 text-3xl leading-[1.12] font-extrabold tracking-[-0.025em] text-balance text-ink sm:text-[2.25rem]">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-[460px] text-[16px] leading-relaxed text-body">
                    {item.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {item.highlights.map((highlight, hIndex) => (
                      <li
                        key={highlight}
                        data-reveal="up"
                        style={stagger(hIndex, 90, 120)}
                        className="flex items-center gap-2.5 text-[15px] font-medium text-ink"
                      >
                        <CheckIcon className={cn("tick shrink-0", meta.checkTone)} />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  data-reveal="fade"
                  style={delay(120)}
                  className={cn(imageFirst && "lg:order-1")}
                >
                  <BrowserFrame>
                    <Image
                      src={meta.screenshot}
                      alt={meta.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1280px) 580px, (min-width: 1024px) 46vw, 92vw"
                      className="object-cover object-left-top"
                    />
                  </BrowserFrame>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
