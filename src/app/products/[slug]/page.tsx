import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Gallery } from "@/components/sections/Gallery";
import { CategoryCard } from "@/components/sections/CategoryCard";
import { ContactSection } from "@/components/sections/ContactSection";
import { Reveal, RevealImage } from "@/components/ui/Reveal";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { ButtonLink } from "@/components/ui/Button";
import { categories, getCategory, standardCategories } from "@/data/products";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return standardCategories.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  return {
    title: `${c.name} – Office Furniture`,
    description: c.summary,
    alternates: { canonical: c.href },
    openGraph: { title: `${c.name} | SpaceMS`, description: c.summary, images: [{ url: c.cover.src }] },
  };
}

export default async function CategoryPage({ params }: Params) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c || c.slug === "hat") notFound();

  const heroImg = c.gallery.find((g) => g.source === "illustrative") ?? c.cover;
  const splitImg = c.gallery[2] ?? c.gallery[0];
  const idx = categories.findIndex((x) => x.slug === c.slug);
  const related = [categories[0], ...categories.filter((x) => x.slug !== c.slug && x.slug !== "hat")].slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow={c.eyebrow}
        title={c.name}
        text={c.summary}
        image={heroImg.src}
        imageAlt={heroImg.alt}
        illustrative={heroImg.source === "illustrative"}
        crumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: c.name }]}
      >
        <ButtonLink href="#enquiry" variant="light">
          Enquire about {c.name.toLowerCase()}
        </ButtonLink>
      </PageHero>

      {/* Intro split */}
      <section className="section bg-white">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">{String(idx + 1).padStart(2, "0")} · Overview</p>
              <h2 className="display-md mt-5">{c.intro.split(". ")[0]}.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="body-lg mt-8">{c.intro.split(". ").slice(1).join(". ")}</p>
            </Reveal>
            <Reveal delay={0.15} className="mt-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-charcoal/50">Typical applications</p>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {c.applications.map((a) => (
                  <li key={a} className="flex items-center gap-3 py-3.5 text-[15px]">
                    <Check className="h-4 w-4 text-sage" aria-hidden /> {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="relative lg:col-span-7">
            <RevealImage className="relative aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image src={c.cover.src} alt={c.cover.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </RevealImage>
            <SourceBadge source={c.cover.source} />
          </div>
        </div>
      </section>

      {/* Considerations */}
      <section className="bg-ivory-light py-20 sm:py-24">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Design considerations</p>
          </Reveal>
          <ul className={`mt-10 grid gap-px bg-line sm:grid-cols-2 ${c.considerations.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {c.considerations.map((k, i) => (
              <Reveal as="li" key={k.title} delay={i * 0.08} className="bg-ivory-light p-8 lg:p-10">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-sand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-lg font-medium tracking-tight">{k.title}</h3>
                <p className="body mt-3">{k.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery */}
      <section className="section bg-white" aria-labelledby="gallery-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <Reveal>
              <p className="eyebrow">Gallery</p>
              <h2 id="gallery-title" className="display-md mt-5">
                {c.name} in context
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-sm text-[13px] leading-6 text-charcoal/55">
                Select an image to view it larger. Images marked “Illustrative image” are licensed stock photography, not SpaceMS products.
              </p>
            </Reveal>
          </div>
          <div className="mt-12">
            <Gallery images={c.gallery} />
          </div>
        </div>
      </section>

      {/* Editorial split */}
      <section className="bg-charcoal text-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[360px] lg:min-h-[640px]">
            <Image src={splitImg.src} alt={splitImg.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            <SourceBadge source={splitImg.source} />
          </div>
          <div className="flex items-center px-6 py-20 sm:px-12 lg:px-20">
            <Reveal>
              <p className="eyebrow !text-sand">Made to measure</p>
              <h2 className="display-md mt-5">Tailored to your space, palette and team.</h2>
              <p className="mt-6 max-w-md text-[15px] leading-8 text-white/65">
                Every SpaceMS project can be customised in finish, colour palette and scale. Share your layout and requirements and our team will recommend the
                right configuration.
              </p>
              <div className="mt-10">
                <ButtonLink href="#enquiry" variant="light">
                  Request a consultation
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="section bg-white" aria-labelledby="related-title">
        <div className="container-x">
          <Reveal className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Explore more</p>
              <h2 id="related-title" className="display-md mt-5">
                Related collections
              </h2>
            </div>
          </Reveal>
          <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r, i) => (
              <Reveal as="li" key={r.slug} delay={i * 0.08}>
                <CategoryCard category={r} aspect="aspect-[4/3]" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection
        eyebrow="Product enquiry"
        title={`Enquire about ${c.name}`}
        product={c.name}
        defaultMessage={`I'm interested in ${c.name} for an upcoming project.`}
        submitLabel="Request Product Enquiry"
      />
    </>
  );
}
