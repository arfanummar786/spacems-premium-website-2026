import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

/** Figures exactly as published on spacems.com. */
export function Stats({ light = false }: { light?: boolean }) {
  return (
    <dl className={`grid grid-cols-2 border-t lg:grid-cols-4 ${light ? "border-white/15" : "border-line"}`}>
      {site.stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08} className={`flex flex-col-reverse border-b py-8 pr-6 lg:border-b-0 lg:py-10 ${light ? "border-white/15" : "border-line"} ${i % 2 === 0 ? "" : "pl-6 lg:pl-0"}`}>
          <dt className={`mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] ${light ? "text-white/55" : "text-charcoal/55"}`}>{s.label}</dt>
          <dd className={`text-4xl font-light tracking-tight sm:text-5xl ${light ? "text-white" : ""}`}>{s.value}</dd>
        </Reveal>
      ))}
    </dl>
  );
}
