import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { ContactSection } from "@/components/sections/ContactSection";
import { categories } from "@/data/products";

export const metadata: Metadata = {
  title: "Products – Office Furniture Collections",
  description:
    "Explore SpaceMS office furniture: HAT height adjustable tables, workstations, office desks, executive furniture, conference tables, ergonomic seating, soft seating and storage solutions.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="A complete collection for the modern workplace."
        text="Modular, ergonomic furniture designed and manufactured in-house, and tailored in finish, colour palette and scale to each project."
        image="/assets/hero/spacems-products-banner.png"
        imageAlt="Office furniture collection in a contemporary interior"
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      {/* Quick index */}
      <nav aria-label="Product categories" className="sticky top-[76px] z-30 border-b border-line bg-white/95 backdrop-blur lg:top-[88px]">
        <ul className="container-x flex gap-6 overflow-x-auto py-4 text-[12px] font-medium whitespace-nowrap [scrollbar-width:none]">
          {categories.map((c, i) => (
            <li key={c.slug}>
              <a href={`#${c.slug}`} className="link-underline pb-1 text-charcoal/70 hover:text-charcoal">
                <span className="mr-2 text-charcoal/35">{String(i + 1).padStart(2, "0")}</span>
                {c.shortName ?? c.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="bg-white">
        {categories.map((c, i) => {
          const flip = i % 2 === 1;
          const second = c.gallery[1] ?? c.gallery[0];
          return (
            <section key={c.slug} id={c.slug} className="scroll-mt-40 border-b border-line py-16 sm:py-24 lg:py-28" aria-labelledby={`${c.slug}-title`}>
              <div className="container-x grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <Reveal className={`relative lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                  <Link href={c.href} className="group relative block aspect-[4/3] overflow-hidden bg-ivory" tabIndex={-1} aria-hidden>
                    <Image
                      src={c.cover.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className={`transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${c.slug === "hat" ? "bg-studio object-contain p-10" : "object-cover"}`}
                    />
                    <SourceBadge source={c.cover.source} />
                  </Link>
                  {c.slug !== "hat" && (
                    <div className={`absolute -bottom-8 hidden w-[34%] border-8 border-white bg-white xl:block ${flip ? "-left-8" : "-right-8"}`}>
                      <div className="relative aspect-[4/5]">
                        <Image src={second.src} alt={second.alt} fill sizes="20vw" className="object-cover" />
                      </div>
                    </div>
                  )}
                </Reveal>
                <Reveal delay={0.1} className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-charcoal/40">
                    {String(i + 1).padStart(2, "0")} — {c.eyebrow}
                  </p>
                  <h2 id={`${c.slug}-title`} className="display-md mt-5">
                    {c.name}
                  </h2>
                  <p className="body-lg mt-6">{c.summary}</p>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {c.applications.slice(0, 4).map((a) => (
                      <li key={a} className="border border-line px-3 py-1.5 text-[12px] text-charcoal/65">
                        {a}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={c.href}
                    className="group mt-10 inline-flex items-center gap-3 bg-charcoal px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-sage"
                  >
                    Explore {c.shortName ?? c.name} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <section className="bg-ivory-light py-14">
        <p className="container-x text-center text-[13px] leading-6 text-charcoal/55">
          Images marked “Illustrative image” are licensed stock photography used to illustrate each category. They are not SpaceMS-manufactured products. Please
          contact us for the current SpaceMS range, finishes and specifications.
        </p>
      </section>

      <ContactSection title="Looking for something specific?" text="Tell us about your project and the products you are considering. Our team will help with options, finishes and planning." />
    </>
  );
}
