import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/client/lib/cn";

import { ArrowRightIcon } from "./icons";

type Variant = "primary" | "outline" | "outlineStrong" | "inverse";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-navy-900 text-white hover:bg-navy-700",
  outline: "border border-line-strong bg-white text-ink hover:border-ink",
  outlineStrong: "border border-ink/80 bg-white text-ink hover:bg-ink hover:text-white",
  inverse: "bg-white text-ink hover:bg-surface",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-13 px-7 text-[15px]",
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  fullWidth?: boolean;
  className?: string;
  onClick?: () => void;
};

/** Pill-shaped link styled as a button (all CTAs on the site are navigation). */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  fullWidth = false,
  className,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap",
        // Motion: lift 1px with a soft shadow on hover, press in slightly on click.
        "transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-out",
        "hover:-translate-y-px hover:shadow-[0_8px_20px_-10px_rgb(14_26_51/0.45)] active:translate-y-0 active:scale-[0.98] active:shadow-none",
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className,
      )}
    >
      {children}
      {withArrow && (
        <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
    </Link>
  );
}
