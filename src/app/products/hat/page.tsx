import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Hand, Layers, MoveVertical, Building, Armchair } from "lucide-react";
import { HatInteractive } from "@/components/hat/HatInteractive";
import { HatVideo } from "@/components/hat/HatVideo";
import { CategoryCard } from "@/components/sections/CategoryCard";
import { ContactSection } from "@/components/sections/ContactSection";
import { Reveal, RevealImage } from "@/components/ui/Reveal";
import { categories } from "@/data/products";

export const metadata: Metadata = {
  title: "HAT – Height Adjustable Table",
  description:
    "HAT by SpaceMS is an electrically height-adjustable table that lets you switch between sitting and standing at the touch of a switch. Designed for flexibility, built around the way you work.",
  alternates: { canonical: "/products/hat" },
  openGraph: {
    title: "HAT – Height Adjustable Table | SpaceMS",
    description: "Designed for flexibility. Built around the way you work.",
    images: [{ url: "/assets/hat/hat-product-reference.png", width: 1254, height: 1254, alt: "SpaceMS HAT height adjustable table" }],
  },
};

const benefits = [
  { icon: MoveVertical, title: "Flexible working positions", text: "Change your working height through the day to suit the task in front of you." },
  { icon: Armchair, title: "Sit-to-stand working", text: "Move between sitting and standing positions without leaving your desk." },
  { icon: Hand, title: "Convenient height adjustment", text: "A control switch under the tabletop raises and lowers the table at a touch." },
  { icon: Layers, title: "Modern workspace functionality", text: "A clean, two-leg frame that sits comfortably in individual and shared settings." },
  { icon: Building, title: "Designed for contemporary offices", text: "Suited to workstations, focus areas, shared desks and leadership cabins." },
];

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "HAT – Height Adjustable Table",
  brand: { "@type": "Brand", name: "SpaceMS" },
  image: "https://www.spacems.com/assets/hat/hat-product-reference.png",
  description: "An electrically height-adjustable table that lets users switch between sitting and standing working positions with a control switch under the tabletop.",
  manufacturer: { "@type": "Organization", name: "SPACE Management Systems India Pvt Ltd" },
};

export default function HatPage() {
  const related = categories.filter((c) => ["workstations", "ergonomic-seating", "office-desks", "storage-solutions"].includes(c.slug));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

      {/* SECTION 1 – PRODUCT HERO */}
      <section className="relative overflow-hidden bg-studio pt-[76px] lg:pt-[88px]">
        <div className="container-x pt-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal/50">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="hover:text-charcoal">
                  Home
                </Link>
                <ChevronRight className="h-3 w-3" aria-hidden />
              </li>
              <li className="flex items-center gap-1.5">
                <Link href="/products" className="hover:text-charcoal">
                  Products
                </Link>
                <ChevronRight className="h-3 w-3" aria-hidden />
              </li>
              <li aria-current="page" className="text-charcoal">
                HAT
              </li>
            </ol>
          </nav>
        </div>
        <div className="container-x grid items-center gap-6 pb-16 pt-10 lg:grid-cols-12 lg:pb-24">
          <div className="relative z-10 lg:col-span-5">
            <Reveal>
              <p className="eyebrow">Signature product</p>
              <h1 className="display-xl mt-6">
                HAT
                <span className="mt-3 block text-[0.42em] font-light leading-tight tracking-[-0.01em] text-charcoal/70">Height Adjustable Table</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-md text-lg leading-8 text-charcoal/70 sm:text-xl">Designed for flexibility. Built around the way you work.</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#hat-enquiry"
                className="group inline-flex items-center justify-center gap-3 bg-charcoal px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-sage"
              >
                Enquire About HAT <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
              <a
                href="#try-hat"
                className="inline-flex items-center justify-center gap-3 border border-charcoal/25 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-charcoal"
              >
                Try the demo
              </a>
            </Reveal>
          </div>
          <div className="relative lg:col-span-7">
            <span className="pointer-events-none absolute -top-6 right-0 select-none text-[28vw] font-semibold leading-none tracking-tighter text-charcoal/[0.04] lg:text-[17vw]" aria-hidden>
              HAT
            </span>
            <RevealImage className="relative mx-auto aspect-square w-full max-w-[760px]">
              <Image
                src="/assets/hat/hat-product-reference.png"
                alt="SpaceMS HAT height adjustable table with wooden tabletop, dark edge, white two-leg frame and under-desk control switch"
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 55vw, 100vw"
                quality={85}
                className="object-contain"
              />
            </RevealImage>
          </div>
        </div>
      </section>

      {/* SECTION 2 – PRODUCT VIDEO */}
      <section className="section bg-white" aria-labelledby="hat-film">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">In motion</p>
              <h2 id="hat-film" className="display-lg mt-5">
                Up and down, at the touch of a switch.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="body-lg">
                HAT is electrically height adjustable. A control switch under the tabletop moves the work surface smoothly up for standing work and back down for
                sitting.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="mt-14">
            <HatVideo className="border border-line" />
          </Reveal>
        </div>
      </section>

      {/* SECTION 3 – INTERACTIVE HEIGHT ADJUSTMENT */}
      <section id="try-hat" className="section scroll-mt-24 bg-ivory-light" aria-label="Interactive height adjustment demonstration">
        <div className="container-x">
          <HatInteractive />
        </div>
      </section>

      {/* Product presentation – multiple layouts of the authentic product photograph */}
      <section className="bg-white py-20 sm:py-28" aria-label="HAT product views">
        <div className="container-x grid gap-4 md:grid-cols-12">
          <Reveal className="relative overflow-hidden bg-sage md:col-span-5">
            <div className="flex h-full min-h-[420px] flex-col justify-between p-10 text-white lg:p-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/70">The details</p>
              <div>
                <p className="text-3xl font-light leading-tight tracking-tight lg:text-4xl">A warm wooden top, a crisp white frame.</p>
                <p className="mt-6 max-w-sm text-[15px] leading-7 text-white/75">
                  Two vertical legs, horizontal floor supports and a discreet control switch under the front edge – a quiet form that suits any office.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative min-h-[420px] overflow-hidden bg-studio md:col-span-7">
            <Image
              src="/assets/hat/hat-product-reference.png"
              alt="Detail of the HAT control switch under the tabletop edge"
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="scale-[2.4] object-cover object-[52%_38%]"
            />
            <span className="absolute bottom-4 left-4 bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/70">Control switch</span>
          </Reveal>
          <Reveal delay={0.05} className="relative min-h-[360px] overflow-hidden bg-studio md:col-span-4">
            <Image src="/assets/hat/hat-product-reference.png" alt="Detail of the HAT white telescopic leg" fill sizes="(min-width: 768px) 33vw, 100vw" className="scale-[2.2] object-cover object-[76%_62%]" />
            <span className="absolute bottom-4 left-4 bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/70">Adjustable leg</span>
          </Reveal>
          <Reveal delay={0.1} className="relative min-h-[360px] overflow-hidden bg-studio md:col-span-4">
            <Image src="/assets/hat/hat-product-reference.png" alt="Detail of the HAT wooden tabletop and edge" fill sizes="(min-width: 768px) 33vw, 100vw" className="scale-[2.2] object-cover object-[30%_28%]" />
            <span className="absolute bottom-4 left-4 bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/70">Wooden tabletop</span>
          </Reveal>
          <Reveal delay={0.15} className="relative min-h-[360px] overflow-hidden bg-studio md:col-span-4">
            <Image src="/assets/hat/hat-product-reference.png" alt="Detail of the HAT white floor support feet" fill sizes="(min-width: 768px) 33vw, 100vw" className="scale-[2.2] object-cover object-[60%_90%]" />
            <span className="absolute bottom-4 left-4 bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/70">Floor supports</span>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4 – PRODUCT BENEFITS */}
      <section className="section bg-charcoal text-white" aria-labelledby="hat-benefits">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow !text-sand">Benefits</p>
              <h2 id="hat-benefits" className="display-lg mt-5">
                Why work at a HAT.
              </h2>
            </Reveal>
          </div>
          <ul className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {benefits.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 0.07} className="bg-charcoal p-8 lg:p-9">
                <b.icon className="h-7 w-7 text-sand" strokeWidth={1.25} aria-hidden />
                <h3 className="mt-10 text-lg font-medium leading-snug tracking-tight">{b.title}</h3>
                <p className="mt-3 text-[14px] leading-7 text-white/60">{b.text}</p>
              </Reveal>
            ))}
          </ul>
          <p className="mt-10 text-[12px] leading-6 text-white/40">
            For dimensions, finishes and technical specifications, please contact the SpaceMS team.
          </p>
        </div>
      </section>

      {/* SECTION 5 – PRODUCT ENQUIRY */}
      <ContactSection
        id="hat-enquiry"
        eyebrow="Product enquiry"
        title="Enquire about HAT"
        text="Planning sit-stand desks for your team? Tell us how many you need and where they will go, and we will get back to you with options."
        submitLabel="Request Product Enquiry"
        product="HAT – Height Adjustable Table"
        defaultMessage="I'd like to know more about HAT – Height Adjustable Table."
      />

      {/* SECTION 6 – RELATED PRODUCTS */}
      <section className="section bg-white" aria-labelledby="hat-related">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Complete the workspace</p>
            <h2 id="hat-related" className="display-md mt-5">
              Related SpaceMS products
            </h2>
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
    </>
  );
}
