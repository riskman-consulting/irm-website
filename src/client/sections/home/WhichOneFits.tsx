import { Container } from "@/client/components/Container";
import { Eyebrow } from "@/client/components/Eyebrow";
import { ProductTag } from "@/client/components/Pill";
import { homeContent } from "@/content/home";
import { routes } from "@/shared/config/site";

const productHref = { engage: routes.engage, riskman: routes.riskman } as const;

export function WhichOneFits() {
  const { whichFits } = homeContent;

  return (
    <section aria-labelledby="which-fits-title" className="bg-surface py-20 md:py-28">
      <Container className="reveal grid gap-10 lg:grid-cols-[1fr_1.85fr] lg:gap-16">
        <div>
          <Eyebrow>{whichFits.eyebrow}</Eyebrow>
          <h2
            id="which-fits-title"
            className="mt-4 text-4xl leading-[1.04] font-extrabold tracking-[-0.04em] text-balance text-ink sm:text-5xl lg:text-[2.75rem]"
          >
            {whichFits.title}
          </h2>
          <p className="mt-5 max-w-[400px] text-[17px] leading-relaxed text-body">
            {whichFits.description}
          </p>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {whichFits.rows.map((row) => (
            <li
              key={row.title}
              className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8"
            >
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.01em] text-ink">{row.title}</h3>
                <p className="mt-1 text-[15px] leading-snug text-body">{row.description}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                {row.tags.map((tag) => (
                  <ProductTag key={tag.label} product={tag.product} href={productHref[tag.product]}>
                    {tag.label}
                  </ProductTag>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
