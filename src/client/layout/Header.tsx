import Link from "next/link";

import { ButtonLink } from "@/client/components/Button";
import { Container } from "@/client/components/Container";
import { IrmLogo } from "@/client/components/logos";
import { routes, siteConfig } from "@/shared/config/site";

import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur-md supports-[backdrop-filter]:bg-white/75">
      <Container className="relative grid h-16 grid-cols-[1fr_auto] items-center md:h-[72px] md:grid-cols-[1fr_auto_1fr]">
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
    </header>
  );
}
