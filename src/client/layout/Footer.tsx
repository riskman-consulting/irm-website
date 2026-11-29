import Link from "next/link";

import { Container } from "@/client/components/Container";
import { CurrentYear } from "@/client/components/CurrentYear";
import { IrmWordmark } from "@/client/components/logos";
import { routes, siteConfig } from "@/shared/config/site";

const linkClass = "text-body transition-colors hover:text-ink";

/**
 * Site footer.
 * - "full": Home page (company blurb, three link columns, legal row)
 * - "compact": every other page (one row)
 */
export function Footer({ variant = "compact" }: { variant?: "full" | "compact" }) {
  return variant === "full" ? <FullFooter /> : <CompactFooter />;
}

function FullFooter() {
  const columns = [
    {
      title: "Products",
      links: [
        { label: "IRM Engage", href: routes.engage },
        { label: "RiskMan GRC", href: routes.riskman },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: routes.about },
        { label: "Contact", href: routes.contact },
      ],
    },
    {
      title: "Get in touch",
      links: [
        { label: "Book a demo", href: routes.contact },
        { label: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
      ],
    },
  ];

  return (
    <footer className="bg-surface">
      <Container className="pt-14 pb-10 md:pt-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-[300px]">
            <Link href={routes.home} aria-label={`${siteConfig.name}: home`}>
              <IrmWordmark withInc />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Affordable workflow and compliance software for accounting firms and corporate teams.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3 lg:gap-x-14"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm font-semibold text-ink">{column.title}</h2>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name} All rights reserved.
          </p>
          <p>
            <Link href={routes.privacy} className={linkClass}>
              Privacy
            </Link>
            <span aria-hidden className="mx-1.5">
              ·
            </span>
            <Link href={routes.terms} className={linkClass}>
              Terms
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}

function CompactFooter() {
  return (
    <footer className="bg-surface">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Link href={routes.home} aria-label={`${siteConfig.name}: home`}>
          <IrmWordmark withInc />
        </Link>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
            <li>
              <Link href={routes.products} className={linkClass}>
                Products
              </Link>
            </li>
            <li>
              <Link href={routes.about} className={linkClass}>
                About
              </Link>
            </li>
            <li>
              <Link href={routes.contact} className={linkClass}>
                Contact
              </Link>
            </li>
            <li className="text-muted">
              © <CurrentYear /> {siteConfig.name}
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
