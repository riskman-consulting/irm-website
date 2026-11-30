import { ButtonLink } from "@/client/components/Button";
import { Container } from "@/client/components/Container";
import { CheckIcon } from "@/client/components/icons";
import { EngageLogo } from "@/client/components/logos";
import { StatusPill } from "@/client/components/Pill";
import { ScreenshotStack, type Screenshot } from "@/client/components/ScreenshotStack";
import { StatRow } from "@/client/components/StatRow";
import { delay, stagger } from "@/client/lib/motion";
import { productsPageContent } from "@/content/products-page";
import { engage } from "@/content/products";

import { productSectionHeading } from "./styles";

import clientManagement from "@/client/assets/screens/engage-client-management.png";
import dashboard from "@/client/assets/screens/engage-dashboard.png";
import workCompletion from "@/client/assets/screens/engage-work-completion.png";

const screenshots: Screenshot[] = [
  { src: dashboard, alt: "IRM Engage senior staff dashboard" },
  { src: clientManagement, alt: "IRM Engage client management list" },
  { src: workCompletion, alt: "IRM Engage work completion and sign-off tracking" },
];

const planCard =
  "flex w-full flex-col rounded-[20px] border bg-white p-6 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_16px_36px_-16px_rgb(14_26_51/0.22)] sm:p-8";

/**
 * Intro (logo, heading, stats, button) beside a stack of product screenshots;
 * plan cards slide up one after another and their ✓ ticks draw themselves;
 * in "What's inside" each item's top line draws left→right.
 */
export function EngageSection() {
  const { engageSection } = productsPageContent;
  const { simple, nexgen } = engage.plans;

  return (
    <section id="engage" aria-labelledby="engage-title">
      <Container className="py-16 md:py-24">
        {/* Intro + screenshots */}
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10">
          <div>
            <div data-reveal="up">
              <EngageLogo size="lg" />
              <h2 id="engage-title" className={`mt-6 ${productSectionHeading}`}>
                {engageSection.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}{" "}
                  </span>
                ))}
              </h2>
            </div>
            <StatRow stats={engageSection.stats} tone="engage" className="mt-8" />
            <div data-reveal="up" style={delay(450)} className="mt-9">
              <ButtonLink href={engageSection.cta.href}>{engageSection.cta.label}</ButtonLink>
            </div>
          </div>

          <ScreenshotStack
            slides={screenshots}
            label={engageSection.screenshotsLabel}
            tone="engage"
            layout="cascade"
          />
        </div>

        {/* Plans (reveal on wrappers; hover lift on the cards) */}
        <div className="mt-16 grid gap-4 md:mt-20 md:grid-cols-2">
          <div data-reveal="up" className="flex">
            <article className={`${planCard} border-engage-200 hover:border-engage-500/50`}>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <h3 className="text-[1.4rem] font-bold tracking-[-0.02em] text-ink">
                  {simple.name}
                </h3>
                <StatusPill tone="engage" surface="tint" dot>
                  {simple.status}
                </StatusPill>
              </div>
              <ul className="mt-6 space-y-2.5">
                {simple.includes.map((item, index) => (
                  <li
                    key={item}
                    data-reveal="up"
                    style={stagger(index, 110, 250)}
                    className="flex items-start gap-2.5 text-[15px] text-body"
                  >
                    <CheckIcon className="tick mt-0.5 shrink-0 text-engage-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <ButtonLink href={simple.cta.href} fullWidth>
                  {simple.cta.label}
                </ButtonLink>
              </div>
            </article>
          </div>

          <div data-reveal="up" style={delay(140)} className="flex">
            <article
              className={`${planCard} border-dashed border-nexgen-200 hover:border-nexgen-500/50`}
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <h3 className="text-[1.4rem] font-bold tracking-[-0.02em] text-ink">
                  {nexgen.name}
                </h3>
                <StatusPill tone="nexgen" surface="tint">
                  {nexgen.status}
                </StatusPill>
              </div>
              <p className="mt-6 text-[15px] leading-relaxed text-body sm:text-base">
                {nexgen.description}
              </p>
              <div className="mt-auto pt-8">
                <ButtonLink href={nexgen.cta.href} variant="outlineStrong" fullWidth>
                  {nexgen.cta.label}
                </ButtonLink>
              </div>
            </article>
          </div>
        </div>

        {/* What's inside */}
        <div className="mt-16 md:mt-20">
          <h3 data-reveal="up" className="text-2xl font-bold tracking-[-0.02em] text-ink">
            {engageSection.whatsInsideTitle}
          </h3>
          <ul className="mt-6 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {engage.whatsInside.map((feature, index) => (
              <li key={feature.title} className="relative pt-5 pb-7">
                <span
                  aria-hidden
                  data-reveal="draw-x"
                  style={stagger(index, 70)}
                  className="absolute inset-x-0 top-0 h-px bg-engage-200"
                />
                <div data-reveal="up" style={stagger(index, 70, 150)}>
                  <h4 className="text-base font-semibold text-ink">{feature.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">{feature.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
