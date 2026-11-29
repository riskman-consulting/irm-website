"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/client/lib/cn";
import { mainNav } from "@/shared/config/site";

/** Desktop navigation. The current page is shown darker and bolder. */
export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-1">
      {mainNav.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-full px-3.5 py-2 text-[15px] transition-colors",
                active ? "font-semibold text-ink" : "text-body hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
