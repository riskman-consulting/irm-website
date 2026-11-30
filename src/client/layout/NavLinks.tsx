"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/client/lib/cn";
import { mainNav } from "@/shared/config/site";

/**
 * Desktop navigation. The current page is darker and bolder with an underline;
 * other links grow an underline from the centre on hover.
 */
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
                "relative rounded-full px-3.5 py-2 text-[15px] transition-colors",
                "after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-0.5 after:origin-center after:rounded-full after:bg-ink after:transition-transform after:duration-300 after:ease-out after:content-['']",
                active
                  ? "font-semibold text-ink after:scale-x-100"
                  : "text-body after:scale-x-0 hover:text-ink hover:after:scale-x-100",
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
