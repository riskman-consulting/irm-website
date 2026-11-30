import { Container } from "@/client/components/Container";
import { ProductTag } from "@/client/components/Pill";
import { delay, stagger } from "@/client/lib/motion";
import { homeContent } from "@/content/home";
import { routes } from "@/shared/config/site";

const productHref = { engage: routes.engage, riskman: routes.riskman } as const;

/** Heading fades up, then the rows appear one after another with their tags popping in. */
export function WhichOneFits() {
  const { whichFits } = homeContent;

  return (
    <section aria-labelledby="which-fits-title" className="bg-surface py-20 md:py-28">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.85fr] lg:gap-16">
        <div data-reveal="up">
          <h2
            id="which-fits-title"
            className="text-4xl leading-[1.04] font-extrabold tracking-[-0.025em] text-balance text-ink sm:text-5xl lg:text-[2.75rem]"
          >
            {whichFits.title}
          </h2>
          <p className="mt-5 max-w-[400px] text-[17px] leading-relaxed text-body">
            {whichFits.description}
          </p>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {whichFits.rows.map((row, index) => (
            <li
              key={row.title}
              data-reveal="up"
              style={stagger(index, 120, 100)}
              className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
            >
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.005em] text-ink">{row.title}</h3>
                <p className="mt-1 text-[15px] leading-snug text-body">{row.description}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                {row.tags.map((tag, tagIndex) => (
                  <span
                    key={tag.label}
                    data-reveal="pop"
                    style={delay(100 + index * 120 + 250 + tagIndex * 80)}
                  >
                    <ProductTag product={tag.product} href={productHref[tag.product]}>
                      {tag.label}
                    </ProductTag>
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
