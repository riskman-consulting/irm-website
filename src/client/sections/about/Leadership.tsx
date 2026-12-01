import Image from "next/image";

import { Container } from "@/client/components/Container";
import { stagger } from "@/client/lib/motion";
import { aboutContent, type Leader } from "@/content/about";

const people: Leader[] = [...aboutContent.leadership.people];

/** Heading fades up; photo cards appear one by one; real photos zoom very slightly on hover. */
export function Leadership() {
  const { leadership } = aboutContent;

  return (
    <section aria-labelledby="leadership-title" className="bg-surface py-20 md:py-28">
      <Container>
        <h2
          id="leadership-title"
          data-reveal="up"
          className="text-4xl leading-[1.04] font-extrabold tracking-[-0.025em] text-ink sm:text-5xl"
        >
          {leadership.title}
        </h2>

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {people.map((person, index) => (
            <li
              key={`${person.name}-${index}`}
              data-reveal="up"
              style={stagger(index, 110, 100)}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[18px] bg-line">
                {person.photo ? (
                  <Image
                    src={person.photo}
                    alt={person.title ? `${person.name}, ${person.title}` : person.name}
                    fill
                    sizes="(min-width: 1264px) 285px, (min-width: 1024px) 23vw, 46vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <PhotoPlaceholder />
                )}
              </div>
              <p className="mt-4 text-base font-semibold text-ink">{person.name}</p>
              {person.title && <p className="mt-0.5 text-sm text-muted">{person.title}</p>}
              {person.linkedin && (
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-medium text-engage-700 hover:text-engage-600"
                >
                  LinkedIn
                  <span className="sr-only"> profile of {person.name} (opens in new tab)</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Soft person outline shown until a real photo is added. */
function PhotoPlaceholder() {
  return (
    <svg
      viewBox="0 0 120 150"
      className="absolute inset-0 size-full text-line-strong"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden
      focusable="false"
    >
      <circle cx="60" cy="62" r="20" fill="currentColor" />
      <path d="M22 150c0-24 17-42 38-42s38 18 38 42z" fill="currentColor" />
    </svg>
  );
}
