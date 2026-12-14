import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "light" | "outline" | "outline-light" | "sage";

const base =
  "group inline-flex items-center justify-center gap-3 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-charcoal text-white hover:bg-sage",
  sage: "bg-sage text-white hover:bg-charcoal",
  light: "bg-white text-charcoal hover:bg-ivory",
  outline: "border border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white",
  "outline-light": "border border-white/40 text-white hover:border-white hover:bg-white hover:text-charcoal",
};

type Common = { variant?: Variant; icon?: boolean; children: ReactNode; className?: string };

export function ButtonLink({ variant = "primary", icon = true, children, className = "", ...rest }: Common & ComponentProps<typeof Link>) {
  return (
    <Link className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <span>{children}</span>
      {icon && <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
    </Link>
  );
}

export function Button({ variant = "primary", icon = false, children, className = "", ...rest }: Common & ComponentProps<"button">) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <span>{children}</span>
      {icon && <ArrowUpRight aria-hidden className="h-4 w-4" />}
    </button>
  );
}

/** Understated text link with animated arrow, used on cards and editorial sections. */
export function ArrowLink({ href, children, light = false, className = "" }: { href: string; children: ReactNode; light?: boolean; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em] ${light ? "text-white" : "text-charcoal"} ${className}`}
    >
      <span className="link-underline pb-1">{children}</span>
      <ArrowUpRight aria-hidden className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
