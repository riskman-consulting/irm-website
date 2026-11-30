import { Container } from "@/client/components/Container";
import { delay } from "@/client/lib/motion";
import { aboutContent } from "@/content/about";

/** Load sequence: heading lines rise one by one; the paragraph fades in from the right. */
export function AboutHero() {
  const { hero } = aboutContent;

  return (
    <section aria-labelledby="about-title">
      <Container className="grid gap-8 pt-14 pb-16 sm:pt-20 md:pt-24 md:pb-24 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:gap-12">
        <div>
          <h1
            id="about-title"
            className="text-[2.5rem] leading-[1.03] font-extrabold tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4rem]"
          >
            {hero.titleLines.map((line, index) => (
              <span key={line} className="anim-rise block" style={delay(index * 110)}>
                {line}{" "}
              </span>
            ))}
          </h1>
        </div>
        <p
          className="anim-from-right max-w-[440px] text-lg leading-relaxed text-pretty text-body lg:pb-3"
          style={delay(380)}
        >
          {hero.description}
        </p>
      </Container>
    </section>
  );
}
