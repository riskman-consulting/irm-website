import { Container } from "@/client/components/Container";
import { stagger } from "@/client/lib/motion";
import { aboutContent } from "@/content/about";

/** Heading fades up; the 3 cards appear one after another; gentle lift on hover. */
export function Values() {
  const { values } = aboutContent;

  return (
    <section aria-labelledby="values-title" className="pt-20 md:pt-28">
      <Container>
        <h2
          id="values-title"
          data-reveal="up"
          className="text-4xl leading-[1.04] font-extrabold tracking-[-0.025em] text-ink sm:text-5xl"
        >
          {values.title}
        </h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {values.items.map((item, index) => (
            <li key={item.title} data-reveal="up" style={stagger(index, 120, 100)} className="flex">
              <div className="w-full rounded-[20px] border border-line bg-white p-7 transition duration-300 ease-out hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_16px_36px_-18px_rgb(14_26_51/0.22)] sm:p-8">
                <h3 className="text-[1.375rem] font-semibold tracking-[-0.01em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-body">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
