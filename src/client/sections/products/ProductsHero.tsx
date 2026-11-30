import { Container } from "@/client/components/Container";
import { ProductTag } from "@/client/components/Pill";
import { delay } from "@/client/lib/motion";
import { productsPageContent } from "@/content/products-page";

/** Load sequence: heading lines rise → paragraph fades in → the three pills pop in one by one. */
export function ProductsHero() {
  const { hero } = productsPageContent;
  const pills = [
    { tone: "engage", ...hero.links.engage },
    { tone: "riskman", ...hero.links.riskman },
    { tone: "neutral", ...hero.links.compare },
  ] as const;

  return (
    <section aria-labelledby="products-title" className="border-b border-line">
      <Container className="flex flex-col items-center pt-14 pb-14 text-center sm:pt-20 md:pt-24 md:pb-20">
        <h1
          id="products-title"
          className="text-[2.6rem] leading-[1.03] font-extrabold tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4rem]"
        >
          {hero.titleLines.map((line, index) => (
            <span key={line} className="anim-rise block" style={delay(index * 110)}>
              {line}{" "}
            </span>
          ))}
        </h1>
        <p
          className="anim-fade mt-6 max-w-[580px] text-lg leading-relaxed text-pretty text-body"
          style={delay(260)}
        >
          {hero.description}
        </p>

        <nav aria-label="On this page" className="mt-8">
          <ul className="flex flex-wrap justify-center gap-2.5">
            {pills.map((pill, index) => (
              <li key={pill.href} className="anim-pop" style={delay(400 + index * 90)}>
                <ProductTag product={pill.tone} size="lg" href={pill.href}>
                  {pill.label}
                </ProductTag>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
