import { ButtonLink } from "@/client/components/Button";
import { Container } from "@/client/components/Container";
import { cn } from "@/client/lib/cn";
import { delay } from "@/client/lib/motion";

/**
 * Centred closing call to action: big heading, optional line of text, one button.
 * Used at the bottom of Home and About.
 */
export function CenteredCta({
  id,
  title,
  description,
  cta,
  withArrow = false,
  bordered = false,
  titleClassName = "max-w-[720px]",
}: {
  /** Unique id for the heading (used by aria-labelledby). */
  id: string;
  title: string;
  description?: string;
  cta: { label: string; href: string };
  withArrow?: boolean;
  /** Thin line above the section (Home). */
  bordered?: boolean;
  /** Width limit for the heading, to control where it wraps. */
  titleClassName?: string;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn("py-20 md:py-28", bordered && "border-t border-line")}
    >
      <Container className="flex flex-col items-center text-center">
        <h2
          id={id}
          data-reveal="up"
          className={cn(
            "text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-ink sm:text-5xl lg:text-[3.25rem]",
            titleClassName,
          )}
        >
          {title}
        </h2>
        {description && (
          <p data-reveal="up" style={delay(120)} className="mt-5 text-lg text-body">
            {description}
          </p>
        )}
        {/* Reveal on a wrapper so it doesn't fight the button's own hover lift. */}
        <div
          data-reveal="up"
          style={delay(description ? 220 : 140)}
          className={description ? "mt-8" : "mt-7"}
        >
          <ButtonLink href={cta.href} withArrow={withArrow}>
            {cta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
