import { ButtonLink } from "@/client/components/Button";
import { Container } from "@/client/components/Container";
import { delay } from "@/client/lib/motion";
import { homeContent } from "@/content/home";

/** Load sequence: heading lines rise one by one → paragraph fades in → buttons appear. */
export function Hero() {
  const { hero } = homeContent;

  return (
    <section aria-labelledby="hero-title" className="pt-16 pb-16 sm:pt-24 md:pt-28 md:pb-20">
      <Container className="flex flex-col items-center text-center">
        <h1
          id="hero-title"
          className="text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.03em] text-balance text-ink sm:text-6xl lg:text-[4.25rem]"
        >
          {hero.titleLines.map((line, index) => (
            <span key={line} className="anim-rise block" style={delay(index * 110)}>
              {line}{" "}
            </span>
          ))}
        </h1>

        <p
          className="anim-fade mt-6 max-w-[650px] text-lg leading-relaxed text-pretty text-body sm:text-[19px]"
          style={delay(260)}
        >
          {hero.description}
        </p>

        <div
          className="anim-rise mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          style={delay(400)}
        >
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
