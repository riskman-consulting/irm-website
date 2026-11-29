import { ButtonLink } from "@/client/components/Button";
import { Container } from "@/client/components/Container";
import { Eyebrow } from "@/client/components/Eyebrow";
import { homeContent } from "@/content/home";
import { nexgen } from "@/content/products";

export function NexGenBanner() {
  const { nexgen: banner } = homeContent;

  return (
    <section id="nexgen" aria-labelledby="nexgen-title" className="pb-20 md:pb-28">
      <Container>
        <div className="reveal flex flex-col gap-6 rounded-[20px] border border-nexgen-200 bg-nexgen-50 px-6 py-8 sm:px-10 md:flex-row md:items-center md:justify-between">
          <div>
            <Eyebrow tone="nexgen">{banner.eyebrow}</Eyebrow>
            <h2
              id="nexgen-title"
              className="mt-3 text-[1.75rem] leading-tight font-extrabold tracking-[-0.035em] text-ink sm:text-[2rem]"
            >
              {nexgen.name}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-body sm:text-base">
              {nexgen.summary}
            </p>
          </div>
          <ButtonLink href={banner.cta.href} variant="outlineStrong" className="shrink-0">
            {banner.cta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
