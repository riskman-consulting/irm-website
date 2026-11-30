import { Container } from "@/client/components/Container";
import { cn } from "@/client/lib/cn";
import { delay } from "@/client/lib/motion";
import { aboutContent, type MilestoneTone } from "@/content/about";

const labelTone: Record<MilestoneTone, string> = {
  past: "text-muted",
  now: "text-engage-600",
  future: "text-nexgen-600",
};

const dotTone: Record<MilestoneTone, string> = {
  past: "bg-ink",
  now: "bg-engage-500",
  future: "bg-nexgen-500",
};

/** Time for the line to reach each point (the line itself draws in ~1.1 s). */
const STEP_MS = 340;

/**
 * Timeline. Desktop: a dark line draws itself left→right across the top, with
 * columns below. Phone and tablet: the line draws top→bottom down the left side.
 * Each dot pops in as the line reaches it, then its text fades in.
 * The "Now" dot keeps a gentle pulse ring.
 */
export function Milestones() {
  const { milestones } = aboutContent;

  return (
    <section aria-labelledby="milestones-title" className="py-20 md:py-28">
      <Container>
        <h2
          id="milestones-title"
          data-reveal="up"
          className="text-4xl leading-[1.04] font-extrabold tracking-[-0.025em] text-ink sm:text-5xl"
        >
          {milestones.title}
        </h2>

        <ol className="relative mt-10 grid gap-8 pl-7 lg:grid-cols-3 lg:gap-6 lg:pt-6 lg:pl-0">
          {/* The timeline line: vertical on small screens, horizontal on desktop. */}
          <span
            aria-hidden
            data-reveal="draw-y"
            className="absolute top-1 bottom-0 left-[5px] w-0.5 bg-ink lg:hidden"
          />
          <span
            aria-hidden
            data-reveal="draw-x"
            className="absolute inset-x-0 top-0 hidden h-0.5 bg-ink lg:block"
          />

          {milestones.items.map((item, index) => {
            const reach = 150 + index * STEP_MS;
            return (
              <li key={`${item.title}-${index}`} className="relative">
                <span
                  aria-hidden
                  data-reveal="pop"
                  style={delay(reach)}
                  className={cn(
                    "absolute top-1 -left-7 size-3 rounded-full ring-4 ring-white lg:-top-[29px] lg:left-0",
                    dotTone[item.tone],
                  )}
                >
                  {item.tone === "now" && (
                    <span className="pulse-ring absolute inset-0 rounded-full bg-engage-500" />
                  )}
                </span>
                <div data-reveal="up" style={delay(reach + 120)}>
                  <p className={cn("font-label text-xs", labelTone[item.tone])}>{item.label}</p>
                  <h3 className="mt-2 text-lg font-semibold tracking-[-0.005em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{item.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
