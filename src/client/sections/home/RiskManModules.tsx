import Link from "next/link";

import { Container } from "@/client/components/Container";
import { Eyebrow } from "@/client/components/Eyebrow";
import { ArrowRightIcon } from "@/client/components/icons";
import { stagger } from "@/client/lib/motion";
import { homeContent } from "@/content/home";
import { riskman } from "@/content/products";
import { routes } from "@/shared/config/site";

/** The navy panel settles in from slightly smaller; tiles follow as a wave; gold edge glow on hover. */
export function RiskManModules() {
  const { riskmanModules } = homeContent;

  return (
    <section aria-labelledby="riskman-modules-title" className="pb-20 md:pb-28">
      <Container>
        <div
          data-reveal="scale"
          className="rounded-[28px] bg-navy-900 px-6 py-12 sm:px-12 sm:py-14 lg:px-14 lg:py-16"
        >
          <Eyebrow tone="riskmanOnDark">{riskmanModules.eyebrow}</Eyebrow>
          <h2
            id="riskman-modules-title"
            className="mt-4 max-w-[720px] text-4xl leading-[1.04] font-extrabold tracking-[-0.025em] text-white sm:text-5xl"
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
              <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            {riskman.modules.map((module, index) => (
              <li key={module.title} data-reveal="up" style={stagger(index, 70, 300)}>
                <Link
                  href={routes.riskman}
                  className="block h-full rounded-2xl border border-navy-700 bg-navy-800 px-4 py-4 transition duration-300 ease-out hover:-translate-y-0.5 hover:border-riskman-400/60 hover:bg-navy-700 hover:shadow-[0_0_0_1px_rgb(232_180_28/0.25),0_12px_28px_-14px_rgb(232_180_28/0.35)] sm:px-5 sm:py-5"
                >
                  <span className="block text-[17px] font-semibold tracking-[-0.005em] text-white">
                    {module.title}
                  </span>
                  <span className="mt-1.5 block font-label text-[11px] tracking-[0.14em] text-navy-400 uppercase">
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
