"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

import { ButtonLink } from "@/client/components/Button";
import { CloseIcon, MenuIcon } from "@/client/components/icons";
import { cn } from "@/client/lib/cn";
import { mainNav, routes } from "@/shared/config/site";

/** Phone / small-tablet navigation: a menu button that opens a drop-down panel. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();

  // Close with the Escape key.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        className="-mr-2 inline-flex size-10 items-center justify-center rounded-full text-ink hover:bg-surface"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-white shadow-lg"
      >
        <nav aria-label="Mobile" className="px-5 pt-2 pb-6">
          <ul className="divide-y divide-line">
            {mainNav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block py-3.5 text-base",
                      active ? "font-semibold text-ink" : "text-body",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ButtonLink href={routes.contact} onClick={close} fullWidth className="mt-4">
            Book a demo
          </ButtonLink>
        </nav>
      </div>
    </div>
  );
}
