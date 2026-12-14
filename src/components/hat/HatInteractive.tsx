"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Interactive, simulated HAT demonstration (no hardware connection).
 *
 * The drawing follows the supplied HAT reference photograph:
 *  - wooden tabletop with a dark edge band
 *  - white two-leg telescopic frame and under-top support
 *  - white horizontal floor feet
 *  - control switch mounted under the front edge of the tabletop
 *
 * Colours are kept in one place so they can be matched exactly to the production finish.
 */
export const HAT_FINISH = {
  topLight: "#D8A45E",
  topDark: "#BF8641",
  grain: "#A9733A",
  edge: "#1E1F1F",
  frame: "#F5F6F6",
  frameShade: "#DCE0E2",
  frameDeep: "#C7CCCF",
};

const SPEED = 0.55; // share of total travel per second

export function HatInteractive() {
  const [h, setH] = useState(0.18); // 0 = lowest (sitting), 1 = highest (standing)
  const [dir, setDir] = useState<0 | 1 | -1>(0);
  const raf = useRef<number | null>(null);
  const last = useRef<number>(0);
  const pressStart = useRef<number>(0);
  const latched = useRef(false);
  const hRef = useRef(h);
  useEffect(() => {
    hRef.current = h;
  }, [h]);

  const stop = useCallback(() => {
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = null;
    setDir(0);
  }, []);

  const run = useCallback(
    (d: 1 | -1) => {
      if (raf.current) cancelAnimationFrame(raf.current);
      setDir(d);
      last.current = performance.now();
      const tick = (t: number) => {
        const dt = Math.min(0.2, (t - last.current) / 1000);
        last.current = t;
        const next = Math.min(1, Math.max(0, hRef.current + d * SPEED * dt));
        hRef.current = next;
        setH(next);
        if (next === 0 || next === 1) {
          raf.current = null;
          setDir(0);
          return;
        }
        raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    },
    [],
  );

  // Press and hold moves while held; a short tap travels all the way ("one-touch").
  const onDown = (d: 1 | -1) => {
    pressStart.current = performance.now();
    latched.current = false;
    run(d);
  };
  const onUp = () => {
    if (performance.now() - pressStart.current < 260) {
      latched.current = true; // let it travel to the end
      return;
    }
    stop();
  };

  useEffect(() => () => stop(), [stop]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setH((v) => Math.min(1, v + 0.05));
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setH((v) => Math.max(0, v - 0.05));
    }
  };

  // ── Geometry (SVG units) ───────────────────────────────
  const W = 1000;
  const floor = 610;
  const topMin = 330;
  const topMax = 150;
  const topY = topMin - (topMin - topMax) * h; // y of the top surface's front edge
  const topThick = 16;
  const underTop = topY + topThick;
  const legs = [250, 750];

  const position = h < 0.35 ? "Sitting" : h > 0.7 ? "Standing" : "Adjusting";

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-8">
        <div
          className="relative overflow-hidden bg-gradient-to-b from-white to-[#eef0f0] focus-visible:outline-2"
          tabIndex={0}
          role="img"
          aria-label={`Simulated HAT height adjustable table, currently ${position.toLowerCase()} position. Use the Raise and Lower buttons or arrow keys.`}
          onKeyDown={onKey}
        >
          <svg viewBox={`0 0 ${W} 680`} className="block h-auto w-full" aria-hidden>
            <defs>
              <linearGradient id="hatTop" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor={HAT_FINISH.topDark} />
                <stop offset="0.45" stopColor={HAT_FINISH.topLight} />
                <stop offset="1" stopColor={HAT_FINISH.topDark} />
              </linearGradient>
              <linearGradient id="hatLeg" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor={HAT_FINISH.frameShade} />
                <stop offset="0.35" stopColor={HAT_FINISH.frame} />
                <stop offset="0.8" stopColor={HAT_FINISH.frame} />
                <stop offset="1" stopColor={HAT_FINISH.frameDeep} />
              </linearGradient>
              <radialGradient id="hatShadow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#202522" stopOpacity="0.22" />
                <stop offset="1" stopColor="#202522" stopOpacity="0" />
              </radialGradient>
              <pattern id="grain" width="120" height="10" patternUnits="userSpaceOnUse">
                <path d="M0 3 C 30 1, 60 5, 120 2" stroke={HAT_FINISH.grain} strokeOpacity="0.18" fill="none" strokeWidth="1" />
                <path d="M0 8 C 40 6, 80 9, 120 7" stroke={HAT_FINISH.grain} strokeOpacity="0.12" fill="none" strokeWidth="1" />
              </pattern>
            </defs>

            {/* floor line & shadow */}
            <line x1="0" y1={floor + 12} x2={W} y2={floor + 12} stroke="#202522" strokeOpacity="0.06" />
            <ellipse cx={W / 2} cy={floor + 10} rx={420} ry={22} fill="url(#hatShadow)" />

            {/* legs & feet */}
            {legs.map((x) => {
              const colTop = underTop + 8;
              const span = floor - colTop;
              // three telescopic stages: lower (widest) fixed, middle and upper slide out
              const lowerH = 150;
              const restH = Math.max(0, span - lowerH);
              const midH = restH / 2 + 6;
              const upperH = restH / 2 + 6;
              return (
                <g key={x}>
                  {/* foot */}
                  <rect x={x - 70} y={floor - 4} width={140} height={14} rx={3} fill="url(#hatLeg)" />
                  <rect x={x - 66} y={floor + 10} width={10} height={4} rx={1} fill={HAT_FINISH.frameDeep} />
                  <rect x={x + 56} y={floor + 10} width={10} height={4} rx={1} fill={HAT_FINISH.frameDeep} />
                  {/* lower stage */}
                  <rect x={x - 24} y={floor - lowerH} width={48} height={lowerH} fill="url(#hatLeg)" />
                  {/* middle stage */}
                  <rect x={x - 21} y={floor - lowerH - midH + 6} width={42} height={midH} fill="url(#hatLeg)" />
                  <rect x={x - 24} y={floor - lowerH} width={48} height={3} fill={HAT_FINISH.frameDeep} opacity="0.7" />
                  {/* upper stage */}
                  <rect x={x - 18} y={colTop} width={36} height={upperH + 2} fill="url(#hatLeg)" />
                  <rect x={x - 21} y={floor - lowerH - midH + 6} width={42} height={3} fill={HAT_FINISH.frameDeep} opacity="0.7" />
                </g>
              );
            })}

            {/* under-top frame: side brackets + crossbar */}
            {legs.map((x) => (
              <rect key={`b${x}`} x={x - 46} y={underTop} width={92} height={10} rx={2} fill="url(#hatLeg)" />
            ))}
            <rect x={legs[0]} y={underTop + 2} width={legs[1] - legs[0]} height={7} fill={HAT_FINISH.frameShade} />

            {/* tabletop: top surface (slight elevation) + dark edge band */}
            <path d={`M ${110} ${topY} L ${890} ${topY} L ${852} ${topY - 34} L ${148} ${topY - 34} Z`} fill="url(#hatTop)" />
            <path d={`M ${110} ${topY} L ${890} ${topY} L ${852} ${topY - 34} L ${148} ${topY - 34} Z`} fill="url(#grain)" />
            <rect x={108} y={topY - 1} width={784} height={topThick} rx={4} fill={HAT_FINISH.edge} />
            <rect x={112} y={topY} width={776} height={2} fill="#ffffff" opacity="0.12" />

            {/* control switch under the front edge */}
            <g transform={`translate(560 ${underTop + 2})`}>
              <rect x="0" y="0" width="98" height="26" rx="5" fill="#151616" />
              <rect x="7" y="7" width="26" height="12" rx="2" fill="#0b0c0c" />
              <text x="20" y="17" textAnchor="middle" fontSize="9" fontFamily="monospace" fill={dir ? "#9fe0b8" : "#d8d8d8"}>
                {dir === 1 ? "▲" : dir === -1 ? "▼" : "•"}
              </text>
              <circle cx="48" cy="13" r="4.5" fill={dir === 1 ? "#64766B" : "#2b2d2d"} />
              <circle cx="64" cy="13" r="4.5" fill={dir === -1 ? "#64766B" : "#2b2d2d"} />
              <circle cx="80" cy="13" r="4.5" fill="#2b2d2d" />
            </g>
          </svg>

          {/* height gauge */}
          <div className="pointer-events-none absolute bottom-6 right-5 top-6 hidden w-24 flex-col items-end justify-between sm:flex">
            <span className={`text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors ${h > 0.7 ? "text-sage" : "text-charcoal/35"}`}>Standing</span>
            <div className="relative my-3 w-px flex-1 bg-charcoal/15">
              <span className="absolute -left-[5px] h-[11px] w-[11px] rounded-full border-2 border-white bg-sage shadow" style={{ bottom: `calc(${h * 100}% - 5px)` }} />
            </div>
            <span className={`text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors ${h < 0.35 ? "text-sage" : "text-charcoal/35"}`}>Sitting</span>
          </div>
          <span className="absolute left-5 top-5 text-[9px] font-semibold uppercase tracking-[0.2em] text-charcoal/40">Simulated demonstration</span>
        </div>
      </div>

      <div className="lg:col-span-4">
        <p className="eyebrow">Try it</p>
        <h3 className="display-md mt-4">Raise. Lower. Find your height.</h3>
        <p className="body mt-5">
          Press <strong className="font-semibold text-charcoal">Raise</strong> or <strong className="font-semibold text-charcoal">Lower</strong>, just as you would with
          the control switch under the HAT tabletop. Tap to travel the full range, or press and hold to stop where you like.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3" role="group" aria-label="Table height controls">
          <button
            type="button"
            onPointerDown={() => onDown(1)}
            onPointerUp={onUp}
            onPointerLeave={() => !latched.current && dir === 1 && stop()}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), run(1))}
            disabled={h >= 1}
            aria-label="Raise tabletop"
            className="group flex items-center justify-center gap-3 bg-charcoal px-6 py-5 text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-sage disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden /> Raise
          </button>
          <button
            type="button"
            onPointerDown={() => onDown(-1)}
            onPointerUp={onUp}
            onPointerLeave={() => !latched.current && dir === -1 && stop()}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), run(-1))}
            disabled={h <= 0}
            aria-label="Lower tabletop"
            className="group flex items-center justify-center gap-3 border border-charcoal/25 px-6 py-5 text-[12px] font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden /> Lower
          </button>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-5 text-[13px]">
          <span className="text-charcoal/55">Position</span>
          <span aria-live="polite" className="font-medium">
            {dir === 1 ? "Raising…" : dir === -1 ? "Lowering…" : position}
          </span>
        </div>
        <p className="mt-6 text-[12px] leading-6 text-charcoal/45">
          This is a visual simulation for illustration only. It is not connected to a table and does not represent exact dimensions or travel speed.
        </p>
      </div>
    </div>
  );
}
