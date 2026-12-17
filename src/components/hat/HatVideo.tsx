"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { hatMedia } from "@/data/hat";

/**
 * HAT product film.
 * - Autoplays muted + looped + inline only when a video file is configured and the visitor has not asked for reduced motion.
 * - No native controls by default; a single discreet play/pause toggle keeps it accessible.
 * - If no film is configured (see src/data/hat.ts), the poster is shown instead.
 */
export function HatVideo({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);
  const hasVideo = Boolean(hatMedia.video);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!pausedByVisitor.current) v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else {
          v.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    pausedByVisitor.current = !v.paused;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <div className={`relative aspect-video overflow-hidden bg-studio ${className}`}>
      {hasVideo ? (
        <>
          <video
            ref={ref}
            className="h-full w-full object-cover"
            poster={hatMedia.poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="HAT height adjustable table moving up and down"
          >
            {hatMedia.videoWebm && <source src={hatMedia.videoWebm} type="video/webm" />}
            <source src={hatMedia.video!} type="video/mp4" />
          </video>
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause video" : "Play video"}
            className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center bg-white/85 text-charcoal backdrop-blur transition-colors hover:bg-white"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </>
      ) : (
        <>
          <Image src={hatMedia.poster} alt="SpaceMS HAT height adjustable table" fill sizes="(min-width: 1024px) 80vw, 100vw" className="object-contain p-6 sm:p-12" />
          <span className="absolute bottom-4 left-4 bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal/60">Product film coming soon</span>
        </>
      )}
    </div>
  );
}
