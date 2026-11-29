import { ButtonLink } from "@/client/components/Button";
import { Container } from "@/client/components/Container";
import { productsPageContent } from "@/content/products-page";

/** The navy banner rises and settles into place. */
export function HelpBanner() {
  const { helpBanner } = productsPageContent;

  return (
    <section aria-labelledby="help-title" className="pb-20 md:pb-24">
      <Container>
        <div
          data-reveal="scale"
          className="flex flex-col gap-6 rounded-[20px] bg-navy-900 px-6 py-10 sm:px-10 md:flex-row md:items-center md:justify-between md:py-11"
        >
          <div>
            <h2
              id="help-title"
              className="text-[1.75rem] leading-tight font-extrabold tracking-[-0.025em] text-white sm:text-[2.1rem]"
            >
              {helpBanner.title}
            </h2>
            <p className="mt-2 text-[15px] text-navy-300 sm:text-base">{helpBanner.description}</p>
          </div>
          <ButtonLink
            href={helpBanner.cta.href}
            variant="inverse"
            className="shrink-0 self-start md:self-auto"
          >
            {helpBanner.cta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
