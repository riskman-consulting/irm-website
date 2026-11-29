import Link from "next/link";

import { ButtonLink } from "@/client/components/Button";
import { Container } from "@/client/components/Container";
import { IrmLogo } from "@/client/components/logos";
import { routes, siteConfig } from "@/shared/config/site";

import { HeaderShell } from "./HeaderShell";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <HeaderShell>
      <Container className="relative grid h-16 grid-cols-[1fr_auto] items-center transition-[height] duration-300 ease-out md:h-[72px] md:grid-cols-[1fr_auto_1fr] md:group-data-[scrolled=true]/header:h-16">
        <Link href={routes.home} aria-label={`${siteConfig.shortName}: home`} className="w-fit">
          <IrmLogo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <NavLinks />
        </nav>

        <div className="hidden justify-self-end md:block">
          <ButtonLink href={routes.contact} size="sm">
            Book a demo
          </ButtonLink>
        </div>

        <MobileMenu />
      </Container>
    </HeaderShell>
  );
}
