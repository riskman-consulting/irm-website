import { Eyebrow } from "@/client/components/Eyebrow";
import { delay } from "@/client/lib/motion";
import { contactContent } from "@/content/contact";
import { siteConfig } from "@/shared/config/site";

/**
 * Left column: heading, "What happens next" steps and contact details.
 * Load sequence: heading rises → text fades in → steps appear one by one, each
 * number circle filling with colour → contact details fade in.
 */
export function ContactIntro() {
  const { intro } = contactContent;
  const { contact } = siteConfig;
  const linkClass = "text-ink underline-offset-4 hover:underline";

  return (
    <div>
      <h1
        id="contact-title"
        className="anim-rise text-[2.75rem] leading-[1.02] font-extrabold tracking-[-0.03em] text-ink sm:text-6xl lg:text-[3.6rem]"
      >
        {intro.title}
      </h1>
      <p
        className="anim-fade mt-5 max-w-[460px] text-lg leading-relaxed text-body"
        style={delay(150)}
      >
        {intro.description}
      </p>

      <h2 className="anim-fade mt-10 text-[15px] font-semibold text-ink" style={delay(250)}>
        {intro.stepsTitle}
      </h2>
      <ol className="mt-4 space-y-4">
        {intro.steps.map((step, index) => (
          <li key={step.title} className="anim-rise flex gap-4" style={delay(320 + index * 130)}>
            <span
              aria-hidden
              className="anim-fill-step flex size-7 shrink-0 items-center justify-center rounded-full border border-engage-500 bg-engage-50 font-label text-xs text-engage-700"
            >
              {index + 1}
            </span>
            <p className="text-[15px] leading-snug">
              <span className="block font-semibold text-ink">{step.title}</span>
              <span className="text-sm text-muted">{step.detail}</span>
            </p>
          </li>
        ))}
      </ol>

      <dl
        style={delay(750)}
        className="anim-fade mt-10 grid grid-cols-1 gap-6 border-t border-line pt-8 min-[420px]:grid-cols-2"
      >
        <div>
          <dt>
            <Eyebrow as="span">{intro.labels.phone}</Eyebrow>
          </dt>
          <dd className="mt-2 text-[15px]">
            <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className={linkClass}>
              {contact.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt>
            <Eyebrow as="span">{intro.labels.office}</Eyebrow>
          </dt>
          <dd className="mt-2 text-[15px] text-ink">
            <address className="not-italic">
              {contact.address.street}
              <br />
              {contact.address.cityStateZip}
            </address>
          </dd>
        </div>
        <div>
          <dt>
            <Eyebrow as="span">{intro.labels.support}</Eyebrow>
          </dt>
          <dd className="mt-2 text-[15px]">
            <a href={`mailto:${contact.supportEmail}`} className={linkClass}>
              {contact.supportEmail}
            </a>
          </dd>
        </div>
      </dl>
    </div>
  );
}
