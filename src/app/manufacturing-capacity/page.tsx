import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal, RevealImage } from "@/components/ui/Reveal";
import { Gallery } from "@/components/sections/Gallery";
import { ContactSection } from "@/components/sections/ContactSection";
import { SourceBadge } from "@/components/ui/SourceBadge";

export const metadata: Metadata = {
  title: "Manufacturing Capacity – 3,20,000+ sq. ft. Facility in Bangalore",
  description:
    "SpaceMS manufactures in-house at a 3,20,000+ sq. ft. facility in Bangalore with dedicated woodworking, metalworking and powder-coating units.",
  alternates: { canonical: "/manufacturing-capacity" },
};

/** Machinery as listed on https://www.spacems.com/manufacturing-capacity/ – no capacities are stated there, so none are shown. */
const machinery = [
  { name: "Salvagnini Panel Bending Machine", group: "Metalworking" },
  { name: "AMADA Big Bending Machine / Automated Bending Cells", group: "Metalworking" },
  { name: "HSG Tube Laser Machine", group: "Metalworking", note: "Cuts large tubes with 0–45° bevel" },
  { name: "HSG High-Power Laser Cutting Machine (GH Series)", group: "Metalworking" },
  { name: "Glorystar Fibre Laser Machine", group: "Metalworking" },
  { name: "HOMAG Edge Banding Machine", group: "Woodworking" },
  { name: "HOMAG Boring / Drilling Machine", group: "Woodworking" },
  { name: "Biesse Rover Multi GO M/G/P Machines", group: "Woodworking" },
  { name: "Beam Saw Machine", group: "Woodworking" },
];

const units = [
  { title: "Woodworking", text: "Panel processing, edge banding, boring and finishing for desks, storage, cabin and meeting furniture." },
  { title: "Metalworking", text: "Laser cutting, tube processing and precision bending for frames, legs and metal storage." },
  { title: "Powder coating", text: "An in-house powder-coating unit for consistent, durable metal finishes." },
];

const practices = [
  "ERP and MES systems for real-time production tracking",
  "FSC-certified wood",
  "Low-emission, water-based adhesives and finishes",
  "Recycled metal and reclaimed wood in selected lines",
  "Just-in-time production",
];

const gallery = [
  { src: "/assets/manufacturing/spacems-facility-a1.jpg", alt: "Panel being cut, with wood dust in the air", source: "spacems" as const },
  { src: "/assets/manufacturing/spacems-facility-a3.jpg", alt: "Stacked timber blocks ready for processing", source: "spacems" as const },
  { src: "/assets/manufacturing/spacems-facility-a33.jpg", alt: "Gloved hands inspecting wooden components", source: "spacems" as const },
  { src: "/assets/manufacturing/spacems-facility-a22.jpg", alt: "Hand checking the finish of a laminated panel", source: "spacems" as const },
  { src: "/assets/manufacturing/spacems-facility-a4.jpg", alt: "Close-up of a curved veneered surface", source: "spacems" as const },
  { src: "/assets/manufacturing/spacems-facility-a44.jpg", alt: "Wooden tabletop with an inset dark strip", source: "spacems" as const },
];

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing capacity"
        title="Made in Bangalore, end to end."
        text="A state-of-the-art 3,20,000 sq. ft. manufacturing facility with an in-house design studio and experience centre."
        image="/assets/manufacturing/spacems-manufacturing-main.jpg"
        imageAlt="CNC router machining a wooden panel"
        crumbs={[{ label: "Home", href: "/" }, { label: "Manufacturing Capacity" }]}
        size="lg"
      />

      {/* Key figure + intro */}
      <section className="section bg-white">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">The facility</p>
            <p className="mt-8 text-[4.5rem] font-light leading-none tracking-tight text-sage sm:text-[6rem] lg:text-[7.5rem]">3,20,000+</p>
            <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-charcoal/55">Sq. ft. manufacturing facility, Bangalore</p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-end lg:col-span-7">
            <p className="body-lg">
              Dedicated woodworking, metalworking and powder-coating units give SpaceMS end-to-end control over manufacturing. Each product moves through the same
              sequence – envision, engineer, evaluate, fabricate, deliver and integrate – within one organisation.
            </p>
          </Reveal>
        </div>
        <div className="container-x mt-20">
          <RevealImage className="relative aspect-[4/3] w-full sm:aspect-[21/9]">
            <Image src="/assets/manufacturing/spacems-empowered.jpg" alt="Production floor with metal stock and overhead lighting" fill sizes="100vw" className="object-cover" />
          </RevealImage>
        </div>
      </section>

      {/* Units */}
      <section className="bg-ivory-light py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Production units</p>
            <h2 className="display-lg mt-5 max-w-3xl">Three disciplines under one roof.</h2>
          </Reveal>
          <ul className="mt-14 grid gap-px bg-line md:grid-cols-3">
            {units.map((u, i) => (
              <Reveal as="li" key={u.title} delay={i * 0.08} className="bg-ivory-light p-8 lg:p-12">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-sand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-8 text-2xl font-light tracking-tight">{u.title}</h3>
                <p className="body mt-4">{u.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Machinery */}
      <section className="section bg-charcoal text-white" aria-labelledby="machinery">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow !text-sand">Machinery</p>
            <h2 id="machinery" className="display-md mt-5">
              Precision equipment from leading global makers.
            </h2>
            <p className="mt-6 text-[15px] leading-8 text-white/60">Machinery from Italy, Japan and Germany, among others, supports both wood and metal production.</p>
          </Reveal>
          <div className="lg:col-span-8">
            {["Metalworking", "Woodworking"].map((g) => (
              <Reveal key={g} className="mb-12 last:mb-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/45">{g}</p>
                <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
                  {machinery
                    .filter((m) => m.group === g)
                    .map((m) => (
                      <li key={m.name} className="flex flex-col justify-between gap-1 py-5 sm:flex-row sm:items-center">
                        <span className="text-lg font-light">{m.name}</span>
                        {m.note && <span className="text-[13px] text-white/50">{m.note}</span>}
                      </li>
                    ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Practices split */}
      <section className="bg-white">
        <div className="grid lg:grid-cols-2">
          <div className="flex items-center px-6 py-20 sm:px-12 lg:order-2 lg:px-20">
            <Reveal>
              <p className="eyebrow">Process & materials</p>
              <h2 className="display-md mt-5">Quality built into every step.</h2>
              <ul className="mt-10 divide-y divide-line border-y border-line">
                {practices.map((p) => (
                  <li key={p} className="py-4 text-[15px] text-charcoal/80">
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="relative min-h-[380px] lg:order-1 lg:min-h-[640px]">
            <Image src="/assets/manufacturing/spacems-facility-a5.jpg" alt="Production being tracked on a tablet" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section bg-ivory-light">
        <div className="container-x">
          <Reveal className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Craft & materials</p>
              <h2 className="display-md mt-5">From raw material to finished furniture.</h2>
            </div>
            <p className="max-w-sm text-[13px] leading-6 text-charcoal/55">Imagery as published on spacems.com.</p>
          </Reveal>
          <Gallery images={gallery} />
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden bg-ivory">
              <Image src="/assets/manufacturing/workshop-metalworking.webp" alt="Metalworking with an angle grinder in a workshop" fill sizes="50vw" className="object-cover" />
              <SourceBadge source="illustrative" />
            </div>
            <div className="relative aspect-[16/10] overflow-hidden bg-ivory">
              <Image src="/assets/manufacturing/production-floor.webp" alt="Furniture production floor with panels and trolleys" fill sizes="50vw" className="object-cover" />
              <SourceBadge source="illustrative" />
            </div>
          </div>
        </div>
      </section>

      <ContactSection
        title="Visit, or start a project."
        text="Discuss a production requirement or arrange a visit to an experience centre. Our team will be in touch."
      />
    </>
  );
}
