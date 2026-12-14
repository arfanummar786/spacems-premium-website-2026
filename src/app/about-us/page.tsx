import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal, RevealImage } from "@/components/ui/Reveal";
import { Stats } from "@/components/sections/Stats";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { ContactSection } from "@/components/sections/ContactSection";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us – Furniture Design & Manufacturing Since 2012",
  description:
    "Established in 2012, Space Management Systems designs and manufactures modular, ergonomic furniture for contemporary work and institutional environments from Bangalore.",
  alternates: { canonical: "/about-us" },
};

/** Timeline exactly as published on https://www.spacems.com/about-us/ */
const timeline = [
  { year: "2012", text: "SpaceMS is established, beginning with a team of 100 employees." },
  { year: "2015", text: "First own manufacturing facility – 50,000 sq. ft. built-up." },
  { year: "2017", text: "Manufacturing expanded by a further 50,000 sq. ft." },
  { year: "2019", text: "Another 50,000 sq. ft. added, with machinery from Salvagnini (Italy), AMADA (Japan) and HOMAG (Germany)." },
  { year: "2020", text: "Bangalore Experience Centre launched." },
  { year: "2021", text: "ESG initiatives introduced; Hyderabad Experience Centre established." },
  { year: "2022", text: "Certifications secured and a further 50,000 sq. ft. of manufacturing added." },
  { year: "2023", text: "A billing milestone of Rs. 100 Crores reached." },
  { year: "2025", text: "Chennai Experience Centre launched." },
  { year: "2026", text: "Manufacturing capacity increased by an additional 1 lakh sq. ft.; Experience Centres launched in Mumbai and Noida." },
];

const ethos = ["Driven by Purpose", "A Culture of Learning", "Grounded in Integrity", "Results with Accountability", "Guided by Care"];
const process = ["Envision", "Engineer", "Evaluate", "Fabricate", "Deliver", "Integrate"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SpaceMS"
        title="Designing the places where work happens."
        text="A furniture design and manufacturing brand for contemporary work and institutional environments, focused on modular, ergonomic solutions."
        image="/assets/about/spacems-about-banner.jpg"
        imageAlt="Contemporary office lounge with pod seating"
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Introduction */}
      <section className="section bg-white">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Who we are</p>
            <h2 className="display-lg mt-5">In-house design. In-house manufacturing.</h2>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="body-lg">
                Space Management Systems (SpaceMS) creates ergonomic furniture solutions that elevate how modern environments perform. Design and manufacturing
                both happen in-house in Bangalore, so every product is shaped by the same team from concept to installation.
              </p>
              <p className="body mt-6">
                Since its establishment in 2012, SpaceMS has grown from a team of 100 employees into a business with a 3,20,000+ sq. ft. manufacturing facility,
                experience centres in multiple cities and more than 5,000 workspace projects delivered on time.
              </p>
            </Reveal>
          </div>
        </div>
        <div className="container-x mt-20 grid gap-4 md:grid-cols-12">
          <RevealImage className="relative aspect-[4/3] md:col-span-8 md:aspect-auto md:min-h-[520px]">
            <Image src="/assets/about/spacems-i2.jpg" alt="Open-plan office with workstations and planters" fill sizes="(min-width: 768px) 66vw, 100vw" className="object-cover" />
          </RevealImage>
          <RevealImage className="relative aspect-[4/5] md:col-span-4 md:aspect-auto">
            <Image src="/assets/about/spacems-i3.jpg" alt="Workstations with storage and task chairs" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
          </RevealImage>
        </div>
        <div className="container-x mt-20">
          <Stats />
        </div>
      </section>

      {/* Vision & ethos */}
      <section className="section bg-ivory-light">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">Our compass</p>
            <blockquote className="mt-8 text-3xl font-light leading-snug tracking-tight sm:text-4xl lg:text-[2.6rem]">
              “To engineer a more sustainable tomorrow through innovation defined by purpose, possibility, and lasting value.”
            </blockquote>
            <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.2em] text-charcoal/45">SpaceMS vision</p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow">Our ethos</p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {ethos.map((e, i) => (
                <li key={e} className="flex items-baseline gap-6 py-5">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-sand">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-xl font-light tracking-tight">{e}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Background / timeline */}
      <section className="section bg-white" aria-labelledby="journey">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Company background</p>
            <h2 id="journey" className="display-lg mt-5">
              A journey of steady growth.
            </h2>
          </Reveal>
          <ol className="mt-16 border-t border-line">
            {timeline.map((t, i) => (
              <Reveal as="li" key={t.year} delay={(i % 3) * 0.05} className="grid gap-3 border-b border-line py-7 sm:grid-cols-12 sm:gap-8">
                <span className="text-3xl font-light tracking-tight text-sage sm:col-span-3 lg:col-span-2">{t.year}</span>
                <p className="text-[15px] leading-7 text-charcoal/75 sm:col-span-9 lg:col-span-8">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Workspace solutions & process */}
      <section className="bg-charcoal text-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[380px] lg:min-h-[720px]">
            <Image src="/assets/about/spacems-stats.jpg" alt="Bright office with desks and storage" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex items-center px-6 py-20 sm:px-12 lg:px-20">
            <div>
              <Reveal>
                <p className="eyebrow !text-sand">Workspace solutions & capabilities</p>
                <h2 className="display-md mt-5">From first idea to final installation.</h2>
                <p className="mt-6 max-w-lg text-[15px] leading-8 text-white/65">
                  SpaceMS delivers workstations, cabin tables, storage, meeting room tables, seating, soft seating and customised solutions, supported by
                  dedicated woodworking, metalworking and powder-coating units, an in-house design studio and experience centres where clients can see products in
                  person.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <ol className="mt-12 grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-3">
                  {process.map((p, i) => (
                    <li key={p} className="bg-charcoal p-5">
                      <span className="text-[11px] font-semibold tracking-[0.2em] text-sand">{String(i + 1).padStart(2, "0")}</span>
                      <p className="mt-3 text-lg font-light">{p}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
              <Reveal delay={0.2} className="mt-12">
                <ButtonLink href="/manufacturing-capacity" variant="light">
                  Manufacturing capacity
                </ButtonLink>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Quality & design philosophy */}
      <section className="section bg-white">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6">
            <RevealImage className="relative aspect-[4/3]">
              <Image src="/assets/about/spacems-workforce.jpg" alt="The SpaceMS team at work" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </RevealImage>
          </div>
          <div className="flex flex-col justify-center lg:col-span-6">
            <Reveal>
              <p className="eyebrow">Quality & design philosophy</p>
              <h2 className="display-md mt-5">Responsible materials, measured processes.</h2>
              <p className="body-lg mt-6">
                Products are designed, engineered and evaluated before fabrication. SpaceMS uses ERP and MES systems for real-time production tracking, FSC-certified
                wood, low-emission water-based adhesives and finishes, and recycled metal and reclaimed wood in selected lines.
              </p>
              <p className="body mt-5">
                SpaceMS is Great Place to Work Certified, and supports its community by donating furniture to underprivileged schools.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <WhyChoose />
      <ContactSection />
    </>
  );
}
