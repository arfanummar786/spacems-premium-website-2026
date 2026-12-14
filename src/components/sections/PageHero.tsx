import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  image: string;
  imageAlt: string;
  crumbs?: Crumb[];
  illustrative?: boolean;
  children?: ReactNode;
  size?: "md" | "lg";
};

/** Full-bleed architectural image hero used on inner pages. */
export function PageHero({ eyebrow, title, text, image, imageAlt, crumbs, illustrative, children, size = "md" }: Props) {
  return (
    <section className={`relative isolate flex items-end overflow-hidden bg-charcoal text-white ${size === "lg" ? "min-h-[88svh]" : "min-h-[72svh] lg:min-h-[78vh]"}`}>
      <Image src={image} alt={imageAlt} fill preload fetchPriority="high" sizes="100vw" quality={85} className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-charcoal/30" />
      <div className="container-x w-full pb-14 pt-36 sm:pb-20 lg:pb-24">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/60">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {c.href ? (
                    <Link href={c.href} className="hover:text-white">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white/90">
                      {c.label}
                    </span>
                  )}
                  {i < crumbs.length - 1 && <ChevronRight className="h-3 w-3" aria-hidden />}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Reveal>
          {eyebrow && <p className="eyebrow !text-sand">{eyebrow}</p>}
          <h1 className="display-xl mt-5 max-w-5xl">{title}</h1>
        </Reveal>
        {text && (
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">{text}</p>
          </Reveal>
        )}
        {children && (
          <Reveal delay={0.2} className="mt-10">
            {children}
          </Reveal>
        )}
      </div>
      {illustrative && (
        <span className="absolute bottom-4 right-5 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/50 sm:right-8 lg:right-12">Illustrative image</span>
      )}
    </section>
  );
}
