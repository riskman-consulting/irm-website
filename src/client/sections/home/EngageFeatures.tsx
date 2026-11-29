import Link from "next/link";

import { Container } from "@/client/components/Container";
import { Eyebrow } from "@/client/components/Eyebrow";
import { ArrowRightIcon } from "@/client/components/icons";
import { cn } from "@/client/lib/cn";
import { homeContent } from "@/content/home";
import { engage } from "@/content/products";

export function EngageFeatures() {
  const { engageFeatures } = homeContent;

  return (
    <section aria-labelledby="engage-features-title" className="py-20 md:py-32">
      <Container className="reveal">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow tone="engage">{engageFeatures.eyebrow}</Eyebrow>
            <h2
              id="engage-features-title"
              className="mt-4 max-w-[600px] text-4xl leading-[1.04] font-extrabold tracking-[-0.04em] text-ink sm:text-5xl"
            >
              {engageFeatures.title}
            </h2>
          </div>
          <Link
            href={engageFeatures.link.href}
            className="group inline-flex shrink-0 items-center gap-1.5 text-[15px] font-semibold text-engage-700 hover:text-engage-600"
          >
            {engageFeatures.link.label}
            <ArrowRightIcon className="transition-transform motion-safe:group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* One rounded box split into cells by 1px "gap" lines. */}
        <ol className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
          {engage.features.map((feature, index) => (
            <li key={feature.title} className="bg-white p-6 sm:p-7">
              <span
                className={cn(
                  "font-mono text-xs",
                  "ai" in feature && feature.ai ? "text-nexgen-600" : "text-engage-600",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.01em] text-ink">
                {feature.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-body">{feature.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
