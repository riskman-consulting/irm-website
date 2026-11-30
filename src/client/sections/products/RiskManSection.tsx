import { ButtonLink } from "@/client/components/Button";
import { Container } from "@/client/components/Container";
import { RiskManLogo } from "@/client/components/logos";
import { ScreenshotStack, type Screenshot } from "@/client/components/ScreenshotStack";
import { StatRow } from "@/client/components/StatRow";
import { cn } from "@/client/lib/cn";
import { delay, stagger } from "@/client/lib/motion";
import { productsPageContent } from "@/content/products-page";
import { riskman, type Module } from "@/content/products";

import controlTesting from "@/client/assets/screens/riskman-control-testing.webp";
import internalAudit from "@/client/assets/screens/riskman-internal-audit.png";
import myTasks from "@/client/assets/screens/riskman-my-tasks.png";

import { productSectionHeading } from "./styles";

const screenshots: Screenshot[] = [
  { src: internalAudit, alt: "RiskMan GRC internal audit plan with risk heat map" },
  { src: myTasks, alt: "RiskMan GRC task list across all modules" },
  { src: controlTesting, alt: "RiskMan GRC control testing analytics" },
];

const modules: Module[] = [...riskman.modules];

/**
 * Intro (logo, heading, stats, button) beside a stack of product screenshots;
 * the 8 module cards appear as a wave; the dark AI card gets one soft light sweep.
 */
export function RiskManSection() {
  const { riskmanSection } = productsPageContent;

  return (
    <section id="riskman" aria-labelledby="riskman-title" className="bg-riskman-50">
      <Container className="py-16 md:py-24">
        {/* Intro + screenshots */}
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-10">
          <div>
            <div data-reveal="up">
              <RiskManLogo size="lg" />
              <h2 id="riskman-title" className={`mt-6 ${productSectionHeading}`}>
                {riskmanSection.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}{" "}
                  </span>
                ))}
              </h2>
            </div>
            <StatRow stats={riskmanSection.stats} tone="riskman" className="mt-8" />
            <div data-reveal="up" style={delay(450)} className="mt-9">
              <ButtonLink href={riskmanSection.cta.href}>{riskmanSection.cta.label}</ButtonLink>
            </div>
          </div>

          <ScreenshotStack
            slides={screenshots}
            label={riskmanSection.screenshotsLabel}
            tone="riskman"
            layout="fan"
          />
        </div>

        {/* Modules (reveal on the list item; hover lift on the card) */}
        <ul className="mt-16 grid gap-3 sm:grid-cols-2 md:mt-20 lg:grid-cols-4 lg:gap-4">
          {modules.map((module, index) => (
            <li key={module.title} data-reveal="up" style={stagger(index, 70)} className="flex">
              <div
                className={cn(
                  "w-full rounded-2xl border p-6 transition duration-300 ease-out hover:-translate-y-1",
                  module.ai
                    ? "sheen border-navy-900 bg-navy-900 hover:shadow-[0_16px_36px_-14px_rgb(13_27_52/0.55)]"
                    : "border-riskman-200 bg-white hover:border-riskman-400/60 hover:shadow-[0_14px_32px_-16px_rgb(14_26_51/0.25)]",
                )}
              >
                <h3
                  className={cn(
                    "text-lg font-semibold tracking-[-0.005em]",
                    module.ai ? "text-white" : "text-ink",
                  )}
                >
                  {module.title}
                </h3>
                <p
                  className={cn(
                    "mt-2 text-sm leading-relaxed",
                    module.ai ? "text-navy-300" : "text-body",
                  )}
                >
                  {module.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
