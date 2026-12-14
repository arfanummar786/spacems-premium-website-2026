import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { categories } from "@/data/products";
import { nav, site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-charcoal text-white">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-end lg:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow !text-sand">Start a conversation</p>
            <p className="mt-5 text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl">Planning a new workspace? Let&rsquo;s build it together.</p>
          </div>
          <Link
            href="/contact-us#enquiry"
            className="group inline-flex items-center gap-3 bg-white px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-ivory"
          >
            Enquire Now <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="Space Management Systems – home" className="relative block h-10 w-[150px]">
            <Image src="/assets/logo/spacems-logo-footer.svg" alt="SpaceMS" fill unoptimized className="object-contain object-left" />
          </Link>
          <p className="mt-7 max-w-sm text-[14px] leading-7 text-white/60">
            Space Management Systems designs and manufactures modular, ergonomic office furniture and workspace solutions, with in-house design and
            manufacturing in Bangalore since 2012.
          </p>
          <div className="mt-8 flex gap-3">
            {site.social.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`SpaceMS on ${s.label}`}
                className="flex h-10 w-10 items-center justify-center border border-white/20 transition-colors hover:border-white hover:bg-white hover:text-charcoal"
              >
                <LinkedInIcon />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sand">Products</p>
          <ul className="mt-6 space-y-3">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={c.href} className="link-underline pb-0.5 text-[14px] text-white/70 hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sand">Company</p>
          <ul className="mt-6 space-y-3">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-underline pb-0.5 text-[14px] text-white/70 hover:text-white">
                  {n.label === "Manufacturing" ? "Manufacturing Capacity" : n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sand">Contact</p>
          <ul className="mt-6 space-y-5 text-[14px] text-white/70">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-sand" aria-hidden />
              <address className="not-italic leading-6">
                <span className="block text-white">{site.contact.headOffice.label}</span>
                {site.contact.headOffice.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sand" aria-hidden />
              <a href={site.contact.phoneHref} className="hover:text-white">
                {site.contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sand" aria-hidden />
              <a href={site.contact.emailHref} className="hover:text-white">
                {site.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-7 text-[12px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p>Experience Centres: {site.contact.experienceCentres.map((c) => c.city).join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}
