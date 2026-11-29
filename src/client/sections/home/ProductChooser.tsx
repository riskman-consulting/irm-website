import Link from "next/link";
import type { ReactNode } from "react";

import { Container } from "@/client/components/Container";
import { Eyebrow } from "@/client/components/Eyebrow";
import { ArrowRightIcon } from "@/client/components/icons";
import { EngageLogo, RiskManLogo } from "@/client/components/logos";
import { Chip, StatusPill } from "@/client/components/Pill";
import { cn } from "@/client/lib/cn";
import { homeContent } from "@/content/home";
import { engage, riskman, type ProductKey } from "@/content/products";

export function ProductChooser() {
  const { chooser } = homeContent;

  return (
    <section aria-label="Our products" className="pb-20 md:pb-28">
      <Container>
        {/* Label row: FOCUSED WORKFLOW ── CHOOSE BY COMPLEXITY ── ENTERPRISE-WIDE */}
        <div
          aria-hidden
          className="flex items-center gap-4 font-mono text-[11px] tracking-[0.16em] text-muted uppercase"
        >
          <span className="hidden sm:inline">{chooser.leftLabel}</span>
          <span className="h-px flex-1 bg-line" />
          <span>{chooser.centerLabel}</span>
          <span className="h-px flex-1 bg-line" />
          <span className="hidden sm:inline">{chooser.rightLabel}</span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <ProductCard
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
  engage: { card: "border-engage-200 bg-engage-50", link: "text-engage-700" },
  riskman: { card: "border-riskman-200 bg-riskman-50", link: "text-riskman-700" },
};

function ProductCard({
  tone,
  logo,
  status,
  audience,
  headline,
  summary,
  highlights,
  cta,
}: {
  tone: ProductKey;
  logo: ReactNode;
  status: ReactNode;
  audience: string;
  headline: string;
  summary: string;
  highlights: readonly string[];
  cta: { label: string; href: string };
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-[20px] border p-6 transition duration-300 sm:p-8",
        "hover:shadow-[0_12px_32px_-12px_rgb(14_26_51/0.18)] motion-safe:hover:-translate-y-0.5",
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
      <h2 className="mt-3 max-w-[480px] text-[1.65rem] leading-[1.12] font-extrabold tracking-[-0.035em] text-ink sm:text-[2rem]">
        {headline}
      </h2>
      <p className="mt-3 max-w-[460px] text-[15px] leading-relaxed text-body sm:text-base">
        {summary}
      </p>

      <ul aria-label="Highlights" className="mt-6 flex flex-wrap gap-2">
        {highlights.map((item) => (
          <Chip key={item}>{item}</Chip>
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
        <ArrowRightIcon className="transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
