import { Container } from "@/client/components/Container";
import { stagger } from "@/client/lib/motion";
import { comparison, engage, riskman } from "@/content/products";
import { productsPageContent } from "@/content/products-page";

/** Table rises in, then its rows fade in top to bottom; on phones the cards stack in one by one. */
export function CompareTable() {
  const { compare } = productsPageContent;

  return (
    <section id="compare" aria-labelledby="compare-title" className="py-20 md:py-28">
      <Container>
        <h2
          id="compare-title"
          data-reveal="up"
          className="text-4xl leading-[1.04] font-extrabold tracking-[-0.025em] text-ink sm:text-5xl"
        >
          {compare.title}
        </h2>

        {/* Desktop / tablet: a real table */}
        <div
          data-reveal="up"
          className="mt-10 hidden overflow-hidden rounded-[20px] border border-line md:block"
        >
          <table className="w-full table-fixed border-collapse text-left text-[15px]">
            <caption className="sr-only">
              {engage.name} and {riskman.name} compared side by side
            </caption>
            <colgroup>
              <col className="w-[24%]" />
              <col className="w-[32%]" />
              <col className="w-[44%]" />
            </colgroup>
            <thead>
              <tr>
                <td className="bg-white" />
                <th scope="col" className="bg-engage-50 px-6 py-5 font-semibold text-ink">
                  {engage.name}
                </th>
                <th scope="col" className="bg-riskman-50 px-6 py-5 font-semibold text-ink">
                  {riskman.name}
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Rows only fade (transforms on table rows are unreliable across browsers). */}
              {comparison.map((row, index) => (
                <tr
                  key={row.label}
                  data-reveal="fade"
                  style={stagger(index, 90, 250)}
                  className="border-t border-line"
                >
                  <th scope="row" className="px-6 py-5 font-semibold text-ink">
                    {row.label}
                  </th>
                  <td className="px-6 py-5 text-body">{row.engage}</td>
                  <td className="px-6 py-5 text-body">{row.riskman}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Phone: one small card per row, no sideways scrolling */}
        <dl className="mt-8 space-y-3 md:hidden">
          {comparison.map((row, index) => (
            <div
              key={row.label}
              data-reveal="up"
              style={stagger(index, 70)}
              className="rounded-2xl border border-line p-5"
            >
              <dt className="text-base font-semibold text-ink">{row.label}</dt>
              <dd className="mt-3 space-y-3 text-[15px]">
                <p>
                  <span className="mb-1 block font-label text-[11px] tracking-[0.14em] text-engage-600 uppercase">
                    {engage.name}
                  </span>
                  <span className="text-body">{row.engage}</span>
                </p>
                <p>
                  <span className="mb-1 block font-label text-[11px] tracking-[0.14em] text-riskman-600 uppercase">
                    {riskman.name}
                  </span>
                  <span className="text-body">{row.riskman}</span>
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
