import { Container } from "@/client/components/Container";
import { stagger } from "@/client/lib/motion";
import { homeContent } from "@/content/home";

/**
 * Four-pillar differentiator section highlighting why teams choose IRM Innovations
 * without using generic "Why choose us" phrasing.
 */
export function WhyUs() {
  const { whyUs } = homeContent;

  return (
    <section aria-labelledby="why-us-title" className="py-20 md:py-28">
      <Container>
        <div
          data-reveal="up"
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
        >
          <h2
            id="why-us-title"
            className="text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-ink sm:text-5xl lg:text-[3.25rem]"
          >
            <span className="block">{whyUs.titleLines[0]}</span>
            <span className="block text-muted">{whyUs.titleLines[1]}</span>
          </h2>
          <p className="max-w-[380px] text-[17px] leading-relaxed text-body lg:mb-1.5">
            {whyUs.description}
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
          {whyUs.reasons.map((reason, index) => (
            <li
              key={reason.number}
              className="bg-white p-7 transition-colors duration-300 hover:bg-surface sm:p-8"
            >
              <div data-reveal="up" style={stagger(index, 80, 120)}>
                <span className="font-label text-xs tracking-[0.14em] text-engage-600">
                  {reason.number}
                </span>
                <h3 className="mt-4 text-lg font-bold tracking-[-0.01em] text-ink">
                  {reason.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-body">{reason.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
