import Link from "next/link";

import { ButtonLink } from "@/client/components/Button";
import { Container } from "@/client/components/Container";
import { homeContent } from "@/content/home";

export function Hero() {
  const { hero } = homeContent;

  return (
    <section aria-labelledby="hero-title" className="pt-16 pb-16 sm:pt-24 md:pt-28 md:pb-20">
      <Container className="flex flex-col items-center text-center">
        <Link
          href="#nexgen"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1 pr-3.5 pl-1 text-[13px] text-body transition-colors hover:border-line-strong hover:text-ink"
        >
          <span className="rounded-full bg-nexgen-100 px-2 py-0.5 text-xs font-semibold text-nexgen-600">
            {hero.badgeTag}
          </span>
          {hero.badgeText}
        </Link>

        <h1
          id="hero-title"
          className="mt-8 text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.045em] text-balance text-ink sm:text-6xl lg:text-[4.25rem]"
        >
          {hero.titleLines.map((line) => (
            <span key={line} className="sm:block">
              {line}{" "}
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-[650px] text-lg leading-relaxed text-pretty text-body sm:text-[19px]">
          {hero.description}
        </p>

        <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href={hero.primaryCta.href} withArrow>
            {hero.primaryCta.label}
          </ButtonLink>
          <ButtonLink href={hero.secondaryCta.href} variant="outline">
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
