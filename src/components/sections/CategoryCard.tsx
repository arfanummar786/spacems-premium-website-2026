import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProductCategory } from "@/data/products";
import { SourceBadge } from "@/components/ui/SourceBadge";

type Props = { category: ProductCategory; index?: number; aspect?: string; sizes?: string };

export function CategoryCard({ category: c, index, aspect = "aspect-[4/5]", sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" }: Props) {
  return (
    <Link href={c.href} className="group block" aria-label={`${c.name} – explore products`}>
      <div className={`relative ${aspect} overflow-hidden bg-ivory`}>
        <Image
          src={c.cover.src}
          alt={c.cover.alt}
          fill
          sizes={sizes}
          className={`transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] ${c.slug === "hat" ? "object-contain p-6 bg-studio" : "object-cover"}`}
        />
        <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-700 group-hover:bg-charcoal/10" />
        {typeof index === "number" && <span className="absolute left-4 top-4 text-[11px] font-semibold tracking-[0.2em] text-white mix-blend-difference">{String(index + 1).padStart(2, "0")}</span>}
        {c.slug === "hat" && <span className="absolute right-4 top-4 bg-sage px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-white">Signature</span>}
        <SourceBadge source={c.cover.source} />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-medium tracking-tight">{c.name}</h3>
          <p className="mt-2 text-[14px] leading-6 text-charcoal/60">{c.summary}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal">
            <span className="link-underline pb-0.5 group-hover:[background-size:100%_1px]">Explore Products</span>
          </span>
        </div>
        <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-line transition-colors duration-500 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
