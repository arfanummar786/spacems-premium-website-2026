import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HomeHero } from "@/components/home/HomeHero";
import { Reveal, RevealImage } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { CategoryCard } from "@/components/sections/CategoryCard";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { ClientsTestimonials } from "@/components/sections/ClientsTestimonials";
import { ContactSection } from "@/components/sections/ContactSection";
import { Stats } from "@/components/sections/Stats";
import { SourceBadge } from "@/components/ui/SourceBadge";
import { categories } from "@/data/products";
import { projects } from "@/data/projects";

const solutions = [
  {
    title: "Open-plan workplaces",
    text: "Workstation systems, storage and seating planned together for large, flexible floor plates.",
    image: "/assets/workstations/white-desk-rows-frosted-partitions.webp",
    alt: "Open-plan office with rows of white workstations and frosted partitions",
    href: "/products/workstations",
  },
  {
    title: "Leadership cabins",
    text: "Executive desks, credenzas and seating composed as calm, considered rooms.",
    image: "/assets/executive-furniture/executive-office-window.webp",
    alt: "Executive office with desk, chair and large window",
    href: "/products/executive-furniture",
  },
  {
    title: "Meeting & boardrooms",
    text: "Conference tables with integrated cable management, scaled to every room.",
    image: "/assets/hero/large-conference-room.webp",
    alt: "Large conference room with long table and chairs",
    href: "/products/conference-tables",
  },
  {
    title: "Collaboration & breakout",
    text: "Soft seating and high tables for the conversations that happen between meetings.",
    image: "/assets/hero/collaborative-lounge.webp",
    alt: "Collaborative lounge with sofa, chairs and table",
    href: "/products/soft-seating",
  },
];

export default function HomePage() {
  const featuredProjects = [projects[1], projects[5], projects[4], projects[2], projects[0]];
  return (
    <>
      {/* A. HERO */}
      <HomeHero />

      {/* B. ABOUT */}
      <section className="section bg-white" aria-labelledby="about-title">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="relative lg:col-span-6">
            <RevealImage className="relative aspect-[4/5] w-full lg:aspect-[5/6]">
              <Image src="/assets/about/spacems-expand1.jpg" alt="Office workstations with storage pedestals and task chairs" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </RevealImage>
            <Reveal delay={0.2} className="absolute -bottom-10 right-0 hidden w-[46%] border-[10px] border-white sm:block lg:-right-10">
              <div className="relative aspect-square">
                <Image src="/assets/manufacturing/spacems-empowered.jpg" alt="SpaceMS manufacturing floor with metal stock and production lines" fill sizes="22vw" className="object-cover" />
              </div>
            </Reveal>
          </div>
          <div className="flex flex-col justify-center lg:col-span-6 lg:pl-6">
            <Reveal>
              <p className="eyebrow">About SpaceMS</p>
              <h2 id="about-title" className="display-lg mt-5">
                Workspace solutions, designed and made in Bangalore.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="body-lg mt-8">
                Space Management Systems is a furniture design and manufacturing company creating modular, ergonomic solutions for contemporary work and
                institutional environments.
              </p>
              <p className="body mt-5">
                Established in 2012, SpaceMS combines an in-house design studio with dedicated woodworking, metalworking and powder-coating units in Bangalore,
                giving it end-to-end control over quality from concept to installation. Every product can be tailored in finish, colour palette and scale to the
                project it serves.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              <ArrowLink href="/about-us">Our story</ArrowLink>
              <ArrowLink href="/manufacturing-capacity">Manufacturing capacity</ArrowLink>
            </Reveal>
          </div>
        </div>
        <div className="container-x mt-24 lg:mt-32">
          <Stats />
        </div>
      </section>

      {/* C. PRODUCT CATEGORIES */}
      <section className="section bg-ivory-light" aria-labelledby="products-title">
        <div className="container-x">
          <SectionHeader
            eyebrow="Products"
            title={<span id="products-title">Furniture for every part of the workplace.</span>}
            text="Eight collections, one design language. Explore workstations, desks, executive furniture, meeting tables, seating and storage – planned to work together."
            action={<ButtonLink href="/products" variant="outline">View all products</ButtonLink>}
          />
          <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {categories.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={(i % 4) * 0.08}>
                <CategoryCard category={c} index={i} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* D. FEATURED PRODUCT – HAT */}
      <section className="relative overflow-hidden bg-white" aria-labelledby="hat-title">
        <div className="grid lg:min-h-[86vh] lg:grid-cols-12">
          <div className="relative flex items-center justify-center bg-studio px-6 py-16 lg:col-span-7 lg:py-0">
            <span className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[34vw] font-semibold leading-none tracking-tighter text-charcoal/[0.035] lg:text-[22vw]">
              HAT
            </span>
            <RevealImage className="relative aspect-square w-full max-w-[720px]">
              <Image src="/assets/hat/hat-product-reference.png" alt="SpaceMS HAT height adjustable table with wooden tabletop and white frame" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-contain" />
            </RevealImage>
            <div className="absolute bottom-8 left-8 hidden items-center gap-3 sm:flex">
              <span className="h-px w-10 bg-charcoal/30" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-charcoal/50">Signature product</span>
            </div>
          </div>
          <div className="flex items-center bg-sage text-white lg:col-span-5">
            <div className="px-6 py-20 sm:px-12 lg:px-16 xl:px-20">
              <Reveal>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/70">HAT · Height Adjustable Table</p>
                <h2 id="hat-title" className="display-lg mt-6">
                  Work Your Way.
                  <br /> Sit or Stand.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 text-base leading-8 text-white/80 sm:text-lg">
                  Introducing HAT – Height Adjustable Table. A flexible workspace solution designed to let you switch between sitting and standing working positions
                  with the touch of a switch.
                </p>
              </Reveal>
              <Reveal delay={0.2} className="mt-12 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/products/hat" variant="light">
                  Explore HAT
                </ButtonLink>
              </Reveal>
              <Reveal delay={0.3}>
                <ul className="mt-14 grid grid-cols-3 border-t border-white/20 pt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
                  <li>Sit</li>
                  <li className="text-center">Stand</li>
                  <li className="text-right">Switch</li>
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* E. WORKSPACE SOLUTIONS */}
      <section className="section bg-white" aria-labelledby="solutions-title">
        <div className="container-x">
          <SectionHeader
            eyebrow="Workspace solutions"
            title={<span id="solutions-title">Integrated environments, not just furniture.</span>}
            text="SpaceMS plans complete workplaces – open-plan floors, cabins, meeting rooms and breakout areas – so every zone works with the next."
          />
        </div>
        <div className="container-x mt-16 lg:mt-20">
          <RevealImage className="relative aspect-[4/3] w-full sm:aspect-[21/9]">
            <Image src="/assets/hero/glass-meeting-room.webp" alt="Glass-walled meeting room inside a modern office" fill sizes="100vw" className="object-cover" />
            <SourceBadge source="illustrative" />
          </RevealImage>
        </div>
        <div className="container-x mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <Link href={s.href} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                  <SourceBadge source="illustrative" />
                </div>
                <h3 className="mt-5 flex items-center justify-between text-lg font-medium tracking-tight">
                  {s.title}
                  <ArrowUpRight className="h-4 w-4 opacity-40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
                </h3>
                <p className="body mt-2">{s.text}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* F. WHY CHOOSE */}
      <WhyChoose />

      {/* G. FEATURED PROJECTS */}
      <section className="section bg-charcoal text-white" aria-labelledby="projects-title">
        <div className="container-x">
          <SectionHeader
            light
            eyebrow="Featured projects"
            title={<span id="projects-title">Workplaces we have furnished.</span>}
            text="A selection of completed SpaceMS installations. Every photograph in this section is from a real SpaceMS project."
            action={
              <ButtonLink href="/projects" variant="outline-light">
                View all projects
              </ButtonLink>
            }
          />
          <div className="mt-16 grid auto-rows-[220px] grid-cols-2 gap-3 sm:auto-rows-[260px] sm:gap-4 lg:mt-20 lg:auto-rows-[300px] lg:grid-cols-4">
            {featuredProjects.map((p, i) => {
              const span = ["col-span-2 row-span-2", "col-span-1 row-span-1", "col-span-1 row-span-1", "col-span-1 row-span-1 lg:col-span-1", "col-span-1 row-span-1"][i];
              return (
                <Reveal key={p.slug} delay={(i % 3) * 0.08} className={`${span} group relative overflow-hidden bg-charcoal-soft`}>
                  <Link href={`/projects#${p.slug}`} className="block h-full w-full">
                    <Image src={p.photos[0].src} alt={p.photos[0].alt} fill sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-sand">{p.photos[0].type}</p>
                      <p className="mt-2 text-lg font-medium tracking-tight sm:text-xl">{p.name}</p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* H. CLIENTS & TESTIMONIALS */}
      <ClientsTestimonials />

      {/* I. CONTACT */}
      <ContactSection />
    </>
  );
}
