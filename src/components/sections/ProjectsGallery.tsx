"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Gallery } from "@/components/sections/Gallery";
import { inspiration, projects, projectTypes, type ProjectType } from "@/data/projects";
import { SourceBadge } from "@/components/ui/SourceBadge";

type Filter = "All" | ProjectType;

export function ProjectsGallery() {
  const [filter, setFilter] = useState<Filter>("All");

  const photos = useMemo(
    () =>
      projects.flatMap((p) => p.photos.map((ph) => ({ ...ph, project: p }))).filter((ph) => filter === "All" || ph.type === filter),
    [filter],
  );
  const inspo = inspiration.filter((i) => filter === "All" || i.type === filter);

  const filters: Filter[] = ["All", ...projectTypes];

  return (
    <div>
      <div role="tablist" aria-label="Filter projects by space type" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`shrink-0 border px-5 py-2.5 text-[12px] font-medium tracking-wide transition-colors ${
              filter === f ? "border-charcoal bg-charcoal text-white" : "border-line text-charcoal/70 hover:border-charcoal hover:text-charcoal"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Project-by-project listing (All) */}
      {filter === "All" ? (
        <div className="mt-14 space-y-24">
          {projects.map((p, i) => (
            <article key={p.slug} id={p.slug} className="scroll-mt-32" aria-labelledby={`${p.slug}-name`}>
              <div className="mb-8 flex flex-col justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-charcoal/40">
                    Project {String(i + 1).padStart(2, "0")}
                    {p.location ? ` · ${p.location}` : ""}
                  </p>
                  <h3 id={`${p.slug}-name`} className="mt-3 text-3xl font-light tracking-tight sm:text-4xl">
                    {p.name}
                  </h3>
                  {p.note && <p className="body mt-3 max-w-xl">{p.note}</p>}
                </div>
                <a href={p.officialUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em]">
                  <span className="link-underline pb-1">View on spacems.com</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
              <Gallery images={p.photos.map((ph) => ({ src: ph.src, alt: ph.alt, source: "project" as const }))} />
            </article>
          ))}
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          <motion.ul key={filter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((ph) => (
              <li key={ph.src} className="group">
                <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                  <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                  <SourceBadge source="project" />
                </div>
                <p className="mt-3 text-[14px] font-medium">{ph.project.name}</p>
                <p className="text-[12px] text-charcoal/50">{ph.type}</p>
              </li>
            ))}
            {photos.length === 0 && (
              <li className="col-span-full border border-dashed border-line p-10 text-center text-[14px] text-charcoal/55">
                Project photographs for this category will be added soon.
              </li>
            )}
          </motion.ul>
        </AnimatePresence>
      )}

      {/* Inspiration – clearly separated */}
      {inspo.length > 0 && (
        <section className="mt-24 border-t border-line pt-14" aria-labelledby="inspiration-title">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Inspiration</p>
              <h3 id="inspiration-title" className="mt-3 text-2xl font-light tracking-tight sm:text-3xl">
                Ideas for {filter === "All" ? "your workplace" : filter.toLowerCase()}
              </h3>
            </div>
            <p className="max-w-md text-[13px] leading-6 text-charcoal/55">
              Licensed stock photography for inspiration only. These are not SpaceMS projects or products.
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {inspo.map((i) => (
              <li key={i.src} className="relative aspect-[4/3] overflow-hidden bg-ivory">
                <Image src={i.src} alt={i.alt} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
                <SourceBadge source="illustrative" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
