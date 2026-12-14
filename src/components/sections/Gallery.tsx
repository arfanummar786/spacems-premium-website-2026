"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { SourceBadge } from "@/components/ui/SourceBadge";
import type { ImageSource } from "@/data/products";

export type GalleryImage = { src: string; alt: string; source: ImageSource | "project"; caption?: string };

/**
 * Editorial product gallery: one large feature image followed by an asymmetric grid.
 * Every image opens in an accessible lightbox (Esc to close, arrow keys to navigate).
 */
export function Gallery({ images, layout = "editorial" }: { images: GalleryImage[]; layout?: "editorial" | "grid" }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, go]);

  // Editorial layout pattern: wide, tall+square, square+tall, repeating.
  const spans =
    layout === "editorial"
      ? ["md:col-span-12 aspect-[16/9]", "md:col-span-7 aspect-[4/3]", "md:col-span-5 aspect-[4/5] md:aspect-auto", "md:col-span-5 aspect-[4/5] md:aspect-auto", "md:col-span-7 aspect-[4/3]", "md:col-span-12 aspect-[21/9]"]
      : ["md:col-span-6 aspect-[4/3]"];

  return (
    <>
      <ul className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-12">
        {images.map((img, i) => (
          <motion.li
            key={img.src + i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ duration: 0.9, delay: (i % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`relative ${spans[i % spans.length]} min-h-[260px] overflow-hidden bg-ivory`}
          >
            <button type="button" onClick={() => setIndex(i)} className="group absolute inset-0 block h-full w-full cursor-zoom-in" aria-label={`View larger: ${img.alt}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={i % 6 === 0 || i % 6 === 5 ? "(min-width: 768px) 92vw, 100vw" : "(min-width: 768px) 55vw, 100vw"}
                className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center bg-white/85 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4" aria-hidden />
              </span>
            </button>
            <SourceBadge source={img.source} />
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/95 p-4 sm:p-10"
            onClick={close}
          >
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full max-h-[86vh] w-full max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={images[index].src} alt={images[index].alt} fill sizes="100vw" quality={85} className="object-contain" />
            </motion.div>
            <p className="absolute bottom-5 left-1/2 w-[90%] -translate-x-1/2 text-center text-[13px] text-white/70">
              {images[index].alt}
              {images[index].source === "illustrative" && <span className="ml-2 text-white/40">· Illustrative image</span>}
              <span className="ml-3 text-white/40">
                {index + 1} / {images.length}
              </span>
            </p>
            <button type="button" onClick={close} autoFocus aria-label="Close image viewer" className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center text-white hover:bg-white/10">
              <X className="h-6 w-6" />
            </button>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white hover:bg-white/10 sm:left-5"
                >
                  <ChevronLeft className="h-7 w-7" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-white hover:bg-white/10 sm:right-5"
                >
                  <ChevronRight className="h-7 w-7" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
