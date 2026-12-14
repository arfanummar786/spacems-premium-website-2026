import { Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

type Props = {
  eyebrow?: string;
  title?: string;
  text?: string;
  submitLabel?: string;
  product?: string;
  defaultMessage?: string;
  id?: string;
};

export function ContactSection({
  eyebrow = "Enquire",
  title = "Let’s talk about your workspace.",
  text = "Share a few details about your project and our team will get in touch to discuss products, finishes and next steps.",
  submitLabel = "Send Enquiry",
  product,
  defaultMessage,
  id = "enquiry",
}: Props) {
  return (
    <section id={id} className="section scroll-mt-24 bg-charcoal text-white">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow !text-sand">{eyebrow}</p>
          <h2 className="display-lg mt-5">{title}</h2>
          <p className="mt-6 max-w-md text-[15px] leading-8 text-white/65">{text}</p>
          <ul className="mt-12 space-y-6 text-[14px]">
            <li className="flex gap-4">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sand" strokeWidth={1.5} aria-hidden />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">Phone</p>
                <a href={site.contact.phoneHref} className="mt-1 block text-white hover:text-sand">
                  {site.contact.phone}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sand" strokeWidth={1.5} aria-hidden />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">Email</p>
                <a href={site.contact.emailHref} className="mt-1 block text-white hover:text-sand">
                  {site.contact.email}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sand" strokeWidth={1.5} aria-hidden />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">{site.contact.headOffice.label}</p>
                <address className="mt-1 not-italic leading-6 text-white/80">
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
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="border border-white/10 bg-white/[0.03] p-6 sm:p-10 lg:p-12">
            <EnquiryForm tone="dark" submitLabel={submitLabel} product={product} defaultMessage={defaultMessage} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
