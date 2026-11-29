import Link from "next/link";
import type { ReactNode } from "react";

import { Container } from "@/client/components/Container";
import { Eyebrow } from "@/client/components/Eyebrow";
import { ArrowRightIcon } from "@/client/components/icons";
import { EngageLogo, RiskManLogo } from "@/client/components/logos";
import { Chip, StatusPill } from "@/client/components/Pill";
import { cn } from "@/client/lib/cn";
import { delay, stagger } from "@/client/lib/motion";
import { homeContent } from "@/content/home";
import { engage, riskman, type ProductKey } from "@/content/products";

export function ProductChooser() {
  const { chooser } = homeContent;

  return (
    <section aria-label="Our products" className="pb-20 md:pb-28">
      <Container>
        <div className="grid gap-4 md:grid-cols-2">
          <ProductCard
            order={0}
            tone="engage"
            logo={<EngageLogo />}
            status={
              <StatusPill tone="engage" dot>
                {engage.status}
              </StatusPill>
            }
            audience={engage.audience}
            headline={engage.headline}
            summary={engage.summary}
            highlights={engage.highlights}
            cta={chooser.engageCta}
          />
          <ProductCard
            order={1}
            tone="riskman"
            logo={<RiskManLogo />}
            status={<StatusPill tone="riskman">{riskman.status}</StatusPill>}
            audience={riskman.audience}
            headline={riskman.headline}
            summary={riskman.summary}
            highlights={riskman.highlights}
            cta={chooser.riskmanCta}
          />
        </div>
      </Container>
    </section>
  );
}

const cardTones: Record<ProductKey, { card: string; link: string }> = {
  engage: {
    card: "border-engage-200 bg-engage-50 hover:border-engage-500/50",
    link: "text-engage-700",
  },
  riskman: {
    card: "border-riskman-200 bg-riskman-50 hover:border-riskman-400/60",
    link: "text-riskman-700",
  },
};

/** Cards slide up as they scroll in (Engage first, RiskMan a beat later); chips follow one by one. */
function ProductCard({
  order,
  tone,
  logo,
  status,
  audience,
  headline,
  summary,
  highlights,
  cta,
}: {
  order: number;
  tone: ProductKey;
  logo: ReactNode;
  status: ReactNode;
  audience: string;
  headline: string;
  summary: string;
  highlights: readonly string[];
  cta: { label: string; href: string };
}) {
  const start = order * 140;

  return (
    // Reveal on the wrapper; hover lift on the card itself, so the two never fight.
    <div data-reveal="up" style={delay(start)} className="flex">
      <article
        className={cn(
          "group relative flex w-full flex-col rounded-[20px] border p-6 transition duration-300 ease-out sm:p-8",
          "hover:-translate-y-1 hover:shadow-[0_16px_36px_-14px_rgb(14_26_51/0.22)]",
          cardTones[tone].card,
        )}
      >
        <div className="flex items-center justify-between gap-4">
          {logo}
          {status}
        </div>

        <Eyebrow tone={tone} className="mt-8 leading-relaxed">
          {audience}
        </Eyebrow>
        <h2 className="mt-3 max-w-[480px] text-[1.65rem] leading-[1.12] font-extrabold tracking-[-0.02em] text-ink sm:text-[2rem]">
          {headline}
        </h2>
        <p className="mt-3 max-w-[460px] text-[15px] leading-relaxed text-body sm:text-base">
          {summary}
        </p>

        <ul aria-label="Highlights" className="mt-6 flex flex-wrap gap-2">
          {highlights.map((item, index) => (
            <Chip key={item} revealStyle={stagger(index, 60, start + 250)}>
              {item}
            </Chip>
          ))}
        </ul>

        {/* The link stretches over the whole card, so the card itself is clickable. */}
        <Link
          href={cta.href}
          className={cn(
            "mt-auto inline-flex items-center gap-2 pt-10 text-[15px] font-semibold",
            "after:absolute after:inset-0 after:rounded-[20px] after:content-['']",
            cardTones[tone].link,
          )}
        >
          {cta.label}
          <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </article>
    </div>
  );
}
