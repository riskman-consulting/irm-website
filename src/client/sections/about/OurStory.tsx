import Link from "next/link";

import { Container } from "@/client/components/Container";
import { aboutContent, type TextSegment } from "@/content/about";

/**
 * Product links: a faint underline is always there (so links stay recognisable);
 * on hover a dark underline slides in over it from the left.
 */
const storyLink =
  "font-semibold text-ink bg-no-repeat pb-0.5 transition-[background-size] duration-300 ease-out " +
  "bg-[image:linear-gradient(var(--color-ink),var(--color-ink)),linear-gradient(var(--color-line-strong),var(--color-line-strong))] " +
  "bg-[size:0%_1.5px,100%_1.5px] bg-[position:0_100%,0_100%] hover:bg-[size:100%_1.5px,100%_1.5px]";

function Segment({ segment }: { segment: TextSegment }) {
  if (segment.href) {
    return (
      <Link href={segment.href} className={storyLink}>
        {segment.text}
      </Link>
    );
  }
  return segment.strong ? (
    <strong className="font-semibold text-ink">{segment.text}</strong>
  ) : (
    <>{segment.text}</>
  );
}

/** Heading on the left; the story paragraph sits in the right-hand column. */
export function OurStory() {
  const { story } = aboutContent;
  const paragraphs: readonly (readonly TextSegment[])[] = story.paragraphs;

  return (
    <section aria-labelledby="story-title" className="bg-surface">
      <Container className="grid gap-8 py-16 md:py-24 lg:grid-cols-[38%_1fr] lg:items-start lg:gap-12">
        <h2
          id="story-title"
          data-reveal="up"
          className="text-4xl leading-[1.04] font-extrabold tracking-[-0.025em] text-ink sm:text-5xl"
        >
          {story.title}
        </h2>
        <div
          data-reveal="up"
          className="max-w-[760px] space-y-5 text-lg leading-[1.7] text-body sm:text-[19px]"
        >
          {paragraphs.map((paragraph, index) => (
            <p key={index}>
              {paragraph.map((segment, i) => (
                <Segment key={i} segment={segment} />
              ))}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}
