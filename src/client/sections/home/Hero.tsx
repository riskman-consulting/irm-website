import { ButtonLink } from "@/client/components/Button";
import { HeroOrbit } from "@/client/sections/shared/HeroOrbit";
import { homeContent } from "@/content/home";

/** Home hero: heading, text and two buttons on the dotted background (no chips). */
export function Hero() {
  const { hero } = homeContent;

  return (
    <HeroOrbit
      titleId="hero-title"
      chips={false}
      titleLines={hero.titleLines}
      description={hero.description}
      actions={
        <>
          <ButtonLink href={hero.primaryCta.href} withArrow>
            {hero.primaryCta.label}
          </ButtonLink>
          <ButtonLink href={hero.secondaryCta.href} variant="outline">
            {hero.secondaryCta.label}
          </ButtonLink>
        </>
      }
    />
  );
}
