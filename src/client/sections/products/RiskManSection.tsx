import { ButtonLink } from "@/client/components/Button";
import { Container } from "@/client/components/Container";
import { Eyebrow } from "@/client/components/Eyebrow";
import { RiskManLogo } from "@/client/components/logos";
import { cn } from "@/client/lib/cn";
import { delay, stagger } from "@/client/lib/motion";
import { productsPageContent } from "@/content/products-page";
import { riskman, type Module } from "@/content/products";

const modules: Module[] = [...riskman.modules];

/**
 * Heading fades up; "Built for" pills pop in; the 8 module cards appear as a
 * wave; the dark AI card gets one soft light sweep; the closing row fades in.
 */
export function RiskManSection() {
  const { riskmanSection } = productsPageContent;

  return (
    <section id="riskman" aria-labelledby="riskman-title" className="bg-riskman-50">
      <Container className="py-16 md:py-24">
        {/* Heading row */}
        <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-12">
          <div data-reveal="up">
            <RiskManLogo size="lg" />
            <h2
              id="riskman-title"
              className="mt-6 max-w-[680px] text-[2rem] leading-[1.08] font-extrabold tracking-[-0.025em] text-ink sm:text-[2.6rem]"
            >
              {riskmanSection.titleLines.map((line) => (
                <span key={line} className="sm:block">
                  {line}{" "}
                </span>
              ))}
            </h2>
          </div>
          <div>
            <Eyebrow tone="riskman">{riskmanSection.builtForLabel}</Eyebrow>
            <ul className="mt-3 flex flex-wrap gap-2">
              {riskman.builtFor.map((item, index) => (
                <li
                  key={item}
                  data-reveal="pop"
                  style={stagger(index, 90, 200)}
                  className="rounded-full border border-riskman-200 bg-white px-3.5 py-1.5 text-sm text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modules (reveal on the list item; hover lift on the card) */}
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 md:mt-12 lg:grid-cols-4 lg:gap-4">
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
                <Eyebrow tone={module.ai ? "riskmanOnDark" : "riskman"}>{module.label}</Eyebrow>
                <h3
                  className={cn(
                    "mt-3 text-lg font-semibold tracking-[-0.005em]",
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

        {/* Closing row */}
        <div
          data-reveal="up"
          style={delay(100)}
          className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between md:mt-14"
        >
          <p className="text-[17px] text-body">{riskmanSection.closing}</p>
          <ButtonLink href={riskmanSection.cta.href} className="self-start sm:self-auto">
            {riskmanSection.cta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
