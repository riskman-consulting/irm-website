import Link from "next/link";

import { Container } from "@/client/components/Container";
import { Eyebrow } from "@/client/components/Eyebrow";
import { ArrowRightIcon } from "@/client/components/icons";
import { homeContent } from "@/content/home";
import { riskman } from "@/content/products";
import { routes } from "@/shared/config/site";

export function RiskManModules() {
  const { riskmanModules } = homeContent;

  return (
    <section aria-labelledby="riskman-modules-title" className="pb-20 md:pb-28">
      <Container>
        <div className="reveal rounded-[28px] bg-navy-900 px-6 py-12 sm:px-12 sm:py-14 lg:px-14 lg:py-16">
          <Eyebrow tone="riskmanOnDark">{riskmanModules.eyebrow}</Eyebrow>
          <h2
            id="riskman-modules-title"
            className="mt-4 max-w-[720px] text-4xl leading-[1.04] font-extrabold tracking-[-0.04em] text-white sm:text-5xl"
          >
            {riskmanModules.title}
          </h2>

          <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <p className="max-w-[640px] text-[17px] leading-relaxed text-navy-300">
              {riskmanModules.description}
            </p>
            <Link
              href={riskmanModules.link.href}
              className="group inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold text-riskman-400 hover:text-riskman-100"
            >
              {riskmanModules.link.label}
              <ArrowRightIcon className="transition-transform motion-safe:group-hover:translate-x-0.5" />
            </Link>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            {riskman.modules.map((module) => (
              <li key={module.title}>
                <Link
                  href={routes.riskman}
                  className="block h-full rounded-2xl border border-navy-700 bg-navy-800 px-5 py-5 transition-colors hover:border-navy-400/50 hover:bg-navy-700"
                >
                  <span className="block text-[17px] font-semibold tracking-[-0.01em] text-white">
                    {module.title}
                  </span>
                  <span className="mt-1.5 block font-mono text-[11px] tracking-[0.14em] text-navy-400 uppercase">
                    {module.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
