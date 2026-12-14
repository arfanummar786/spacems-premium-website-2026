import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us – Enquiries, Experience Centres & Factory",
  description: "Contact SpaceMS: call +91 77603 09524, email enquiries@spacems.com, or visit our experience centres in Bangalore, Chennai and Hyderabad.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.contact.headOffice.mapQuery)}&output=embed`;
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Have a workspace in mind?"
        text="Reach out to us anytime. Our team will help you with products, planning and next steps."
        image="/assets/hero/spacems-contact-banner.jpg"
        imageAlt="Executive office with desk and lounge chairs"
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section id="enquiry" className="section scroll-mt-24 bg-white">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">Get in touch</p>
              <h2 className="display-md mt-5">Talk to SpaceMS</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="mt-12 divide-y divide-line border-y border-line">
                <li className="flex gap-5 py-6">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-sage" strokeWidth={1.5} aria-hidden />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/50">Phone</p>
                    <a href={site.contact.phoneHref} className="mt-1.5 block text-lg hover:text-sage">
                      {site.contact.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-5 py-6">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-sage" strokeWidth={1.5} aria-hidden />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/50">Email</p>
                    <a href={site.contact.emailHref} className="mt-1.5 block text-lg hover:text-sage">
                      {site.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-5 py-6">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-sage" strokeWidth={1.5} aria-hidden />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/50">{site.contact.headOffice.label}</p>
                    <address className="mt-1.5 not-italic leading-7 text-charcoal/80">
                      <span className="block font-medium text-charcoal">{site.legalName}</span>
                      {site.contact.headOffice.lines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </address>
                  </div>
                </li>
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="bg-ivory-light p-6 sm:p-10 lg:p-14">
              <p className="eyebrow">Enquiry form</p>
              <h2 className="mt-4 text-2xl font-light tracking-tight sm:text-3xl">Tell us about your project</h2>
              <div className="mt-8">
                <EnquiryForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Map */}
      <section aria-label="Map – Corporate Office & Factory" className="bg-white">
        <div className="container-x">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory sm:aspect-[21/9]">
            <iframe
              title="Map showing the SpaceMS Corporate Office & Factory, Bangalore"
              src={mapSrc}
              className="absolute inset-0 h-full w-full grayscale-[0.6]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Experience centres */}
      <section className="section bg-white" aria-labelledby="centres">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">Experience centres</p>
            <h2 id="centres" className="display-md mt-5">
              See and feel the furniture in person.
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-px bg-line md:grid-cols-3">
            {site.contact.experienceCentres.map((c, i) => (
              <Reveal as="li" key={c.city} delay={i * 0.08} className="flex flex-col justify-between bg-white p-8 lg:p-10">
                <div>
                  <p className="text-2xl font-light tracking-tight">{c.city}</p>
                  <address className="mt-4 not-italic text-[14px] leading-7 text-charcoal/65">
                    {c.lines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </div>
                <a href={c.map} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em]">
                  <span className="link-underline pb-1">Open in Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Product enquiry CTA */}
      <section className="bg-sage text-white">
        <div className="container-x flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center lg:py-20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/70">Product enquiry</p>
            <p className="mt-4 text-3xl font-light tracking-tight sm:text-4xl">Interested in HAT – Height Adjustable Table?</p>
          </div>
          <ButtonLink href="/products/hat#hat-enquiry" variant="light">
            Enquire About HAT
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
