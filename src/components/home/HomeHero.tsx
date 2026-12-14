"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-charcoal text-white">
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <motion.div initial={reduce ? false : { scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease }} className="absolute inset-0">
          <Image
            src="/assets/hero/open-office-architectural.webp"
            alt="Architectural open-plan office interior with tall windows, desks and seating"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            quality={85}
            className="object-cover object-[center_72%]"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/45 to-charcoal/20" />
      <div className="absolute inset-y-0 left-0 -z-10 w-2/3 bg-gradient-to-r from-charcoal/60 to-transparent" />

      <motion.div style={{ opacity: fade }} className="container-x w-full pb-16 pt-40 sm:pb-24 lg:pb-28">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3, ease }} className="eyebrow !text-sand">
          Space Management Systems · Since 2012
        </motion.p>
        <h1 className="display-xl mt-6 max-w-[15ch] xl:max-w-[16ch]">
          {["Spaces That Inspire.", "Workplaces That Perform."].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={`block ${i === 1 ? "text-white/90" : ""}`}
                initial={reduce ? false : { y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.2, delay: 0.45 + i * 0.14, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease }}
            className="max-w-xl text-base leading-8 text-white/75 sm:text-lg lg:col-span-6"
          >
            Creating functional, inspiring and thoughtfully designed workspaces through innovative furniture solutions.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.05, ease }}
            className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end"
          >
            <Link
              href="/products"
              className="group inline-flex items-center justify-center gap-3 bg-white px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-ivory"
            >
              Explore Products <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <Link
              href="/about-us"
              className="group inline-flex items-center justify-center gap-3 border border-white/40 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white hover:text-charcoal"
            >
              Discover SpaceMS
            </Link>
          </motion.div>
        </div>

        <div className="mt-16 hidden items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50 sm:flex">
          <span className="relative h-10 w-px overflow-hidden bg-white/20">
            <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-white" animate={reduce ? undefined : { y: ["-100%", "200%"] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
          </span>
          Scroll
        </div>
      </motion.div>
      <span className="absolute bottom-4 right-5 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/40 sm:right-8 lg:right-12">Illustrative image</span>
    </section>
  );
}
