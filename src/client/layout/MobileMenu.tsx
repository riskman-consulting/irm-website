"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

import { ButtonLink } from "@/client/components/Button";
import { CloseIcon, MenuIcon } from "@/client/components/icons";
import { cn } from "@/client/lib/cn";
import { stagger } from "@/client/lib/motion";
import { mainNav, routes } from "@/shared/config/site";

/**
 * Phone / small-tablet navigation: a menu button that opens a drop-down panel.
 * The panel slides down, links appear one after another, and ☰ morphs into ✕.
 * When closed the panel is `inert`, so it can't be tabbed into or read out.
 */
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
        className="relative -mr-2 inline-flex size-10 items-center justify-center rounded-full text-ink hover:bg-surface"
      >
        <MenuIcon
          className={cn(
            "absolute transition duration-300 ease-out",
            open ? "scale-75 rotate-90 opacity-0" : "opacity-100",
          )}
        />
        <CloseIcon
          className={cn(
            "absolute transition duration-300 ease-out",
            open ? "opacity-100" : "scale-75 -rotate-90 opacity-0",
          )}
        />
      </button>

      <div
        id={panelId}
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-full origin-top border-b border-line bg-white shadow-lg transition duration-300 ease-out",
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="px-5 pt-2 pb-6">
          <ul className="divide-y divide-line">
            {mainNav.map((item, index) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li
                  key={item.href}
                  style={stagger(index, 50, 60)}
                  className={cn(
                    "transition [transition-delay:var(--d)] duration-300 ease-out",
                    open ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0",
                  )}
                >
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
