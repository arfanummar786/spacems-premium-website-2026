import type { ImageSource } from "@/data/products";

/** Small, honest label shown on illustrative stock imagery so it is never mistaken for a SpaceMS product or project. */
export function SourceBadge({ source, className = "" }: { source: ImageSource | "project"; className?: string }) {
  if (source === "spacems" || source === "supplied") return null;
  const label = source === "project" ? "SpaceMS project" : "Illustrative image";
  return (
    <span
      className={`pointer-events-none absolute z-10 bg-white/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-charcoal/70 backdrop-blur-sm ${className || "bottom-3 left-3"}`}
    >
      {label}
    </span>
  );
}
