import { Container } from "@/client/components/Container";
import { stagger } from "@/client/lib/motion";
import { contactContent } from "@/content/contact";

/** Heading fades up; the questions appear one after another. */
export function ContactFaq() {
  const { faq } = contactContent;

  return (
    <section aria-labelledby="faq-title" className="bg-surface py-20 md:py-24">
      <Container className="grid gap-8 lg:grid-cols-[38%_1fr] lg:gap-0">
        <h2
          id="faq-title"
          data-reveal="up"
          className="text-4xl leading-[1.04] font-extrabold tracking-[-0.025em] text-ink sm:text-[2.6rem]"
        >
          {faq.title}
        </h2>
        <dl className="divide-y divide-line border-y border-line">
          {faq.items.map((item, index) => (
            <div
              key={item.question}
              data-reveal="up"
              style={stagger(index, 120, 100)}
              className="py-6"
            >
              <dt className="text-[17px] font-semibold tracking-[-0.005em] text-ink">
                {item.question}
              </dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-body">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
