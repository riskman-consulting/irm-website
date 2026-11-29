import { ButtonLink } from "@/client/components/Button";
import { Container } from "@/client/components/Container";
import { homeContent } from "@/content/home";

export function FinalCta() {
  const { finalCta } = homeContent;

  return (
    <section aria-labelledby="final-cta-title" className="border-t border-line py-20 md:py-28">
      <Container className="reveal flex flex-col items-center text-center">
        <h2
          id="final-cta-title"
          className="max-w-[720px] text-4xl leading-[1.04] font-extrabold tracking-[-0.045em] text-balance text-ink sm:text-5xl lg:text-[3.5rem]"
        >
          {finalCta.title}
        </h2>
        <p className="mt-5 text-lg text-body">{finalCta.description}</p>
        <ButtonLink href={finalCta.cta.href} withArrow className="mt-8">
          {finalCta.cta.label}
        </ButtonLink>
      </Container>
    </section>
  );
}
