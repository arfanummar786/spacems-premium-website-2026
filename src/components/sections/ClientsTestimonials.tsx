import { Quote } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Client logos & testimonials.
 * PLACEHOLDERS ONLY – replace with approved client logos (public/assets/clients/) and approved testimonials.
 * No client names or quotes are invented here.
 */
export function ClientsTestimonials() {
  const logoSlots = Array.from({ length: 8 });
  const testimonialSlots = Array.from({ length: 2 });
  return (
    <section className="section bg-white" aria-labelledby="clients-title">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Clients</p>
          <h2 id="clients-title" className="display-lg mt-5">
            Trusted by organisations that care about their workplaces.
          </h2>
        </Reveal>

        <ul className="mt-16 grid grid-cols-2 border-l border-t border-line sm:grid-cols-4" aria-label="Client logos (placeholders)">
          {logoSlots.map((_, i) => (
            <li key={i} className="flex aspect-[5/3] items-center justify-center border-b border-r border-line">
              <span className="flex h-10 w-28 items-center justify-center border border-dashed border-charcoal/15 text-[9px] font-semibold uppercase tracking-[0.2em] text-charcoal/30">
                Client logo
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {testimonialSlots.map((_, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <figure className="flex h-full flex-col justify-between bg-ivory-light p-10 lg:p-14">
                <Quote className="h-8 w-8 text-sand" strokeWidth={1.25} aria-hidden />
                <blockquote className="mt-8 text-xl font-light leading-relaxed tracking-tight text-charcoal/40 lg:text-2xl">
                  Client testimonial to be added once approved by the client.
                </blockquote>
                <figcaption className="mt-10 border-t border-line pt-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal/35">
                  Name, Designation · Company
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-[11px] uppercase tracking-[0.2em] text-charcoal/35">Placeholder content – awaiting approved client information</p>
      </div>
    </section>
  );
}
