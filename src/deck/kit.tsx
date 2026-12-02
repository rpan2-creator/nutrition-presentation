"use client";

import { useEffect, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";

export const F = (id: string) => `/food/${id}.webp`;
export const EASE = [0.3, 0.7, 0.2, 1] as const;

/** Holds its space and fades/rises in when `on` — so reveals never shift the layout. */
export function Reveal({
  on = true,
  delay = 0,
  y = 14,
  x = 0,
  className = "",
  children,
  style,
}: {
  on?: boolean;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={false}
      animate={on ? { opacity: 1, y: 0, x: 0, filter: "blur(0px)" } : { opacity: 0, y, x, filter: "blur(3px)" }}
      transition={{ duration: 0.5, delay: on ? delay : 0, ease: EASE }}
      aria-hidden={!on}
    >
      {children}
    </motion.div>
  );
}

/** A number that counts up to its value when it becomes visible. */
export function CountUp({ to, from = 0, decimals = 0, run = true, duration = 1.1, delay = 0, suffix = "", prefix = "" }: { to: number; from?: number; decimals?: number; run?: boolean; duration?: number; delay?: number; suffix?: string; prefix?: string }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(from);
  const [v, setV] = useState(from);
  useEffect(() => {
    if (!run) {
      mv.set(from);
      setV(from);
      return;
    }
    if (reduce) {
      setV(to);
      return;
    }
    const c = animate(mv, to, { duration, delay, ease: EASE, onUpdate: (x) => setV(x) });
    return () => c.stop();
  }, [run, to, from, duration, delay, reduce, mv]);
  return (
    <span className="tabular-nums">
      {prefix}
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** A horizontal bar that grows from 0 when `run`. */
export function GrowBar({ value, max = 100, color, run = true, delay = 0, height = 18, track = "color-mix(in srgb, var(--ink) 7%, transparent)", radius = 6 }: { value: number; max?: number; color: string; run?: boolean; delay?: number; height?: number; track?: string; radius?: number }) {
  return (
    <div className="relative w-full overflow-hidden" style={{ height, background: track, borderRadius: radius }}>
      <motion.div
        className="absolute inset-y-0 left-0"
        style={{ background: color, borderRadius: radius }}
        initial={false}
        animate={{ width: run ? `${Math.max(0.8, (value / max) * 100)}%` : "0%" }}
        transition={{ duration: 0.9, delay: run ? delay : 0, ease: EASE }}
      />
    </div>
  );
}

/** Painted food that sits on the page (white photo backgrounds melt away). */
export function Food({ id, className = "", style, float = false, delay = 0 }: { id: string; className?: string; style?: React.CSSProperties; float?: boolean; delay?: number }) {
  return (
    <img src={F(id)} alt="" draggable={false} className={`food illus ${float ? "bob" : ""} ${className}`} style={{ animationDelay: `${delay}s`, ...style }} />
  );
}

/** The quiet label in a slide's top-left that says which part of the talk we're in. */
export function Kicker({ children, color = "var(--red-2)" }: { children: React.ReactNode; color?: string }) {
  return (
    <p className="text-[22px] font-semibold" style={{ color }}>
      {children}
    </p>
  );
}

export function Title({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`font-display text-[64px] font-semibold leading-[1.02] ${className}`}>{children}</h2>;
}

/** A small hand-drawn style arrow that draws itself. */
export function DrawArrow({ on = true, delay = 0, w = 90, color = "var(--ink)" }: { on?: boolean; delay?: number; w?: number; color?: string }) {
  return (
    <svg width={w} height="28" viewBox={`0 0 ${w} 28`} aria-hidden>
      <motion.path
        d={`M4 14 C ${w * 0.35} 6, ${w * 0.6} 22, ${w - 10} 14`}
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        initial={false}
        animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
        transition={{ duration: 0.55, delay: on ? delay : 0, ease: EASE }}
      />
      <motion.path
        d={`M${w - 20} 6 L${w - 8} 14 L${w - 20} 22`}
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={false}
        animate={{ opacity: on ? 1 : 0 }}
        transition={{ duration: 0.2, delay: on ? delay + 0.45 : 0 }}
      />
    </svg>
  );
}

/** Principle tag: names the course concept a design choice uses. */
export function Principle({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[17px] font-semibold ${dark ? "bg-[#f4ecdd]/12 text-[#f4ecdd]" : "bg-ink/[0.07] text-ink"}`}>
      <span className="h-2 w-2 rounded-full bg-red" aria-hidden />
      {children}
    </span>
  );
}
