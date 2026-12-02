"use client";

import { createContext, useContext, useEffect, useState } from "react";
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
  return <h2 className={`font-display text-[60px] font-bold leading-[1.0] ${className}`}>{children}</h2>;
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

/** True inside presenter thumbnails: auto-play components render their final frame and stop. */
export const StillCtx = createContext(false);
export const useStill = () => useContext(StillCtx);

/**
 * Seconds since the component mounted, ticking ~30 times a second.
 * `loop` wraps it; in a still (thumbnail) it returns `stillAt`.
 */
export function useSeconds({ loop, stillAt = 999 }: { loop?: number; stillAt?: number } = {}) {
  const still = useStill();
  const reduce = useReducedMotion();
  const [t, setT] = useState(0);
  useEffect(() => {
    if (still || reduce) return;
    const t0 = performance.now();
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      if (now - last > 33) {
        last = now;
        setT((now - t0) / 1000);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [still, reduce]);
  if (still || reduce) return loop ? Math.min(stillAt, loop - 0.01) : stillAt;
  return loop ? t % loop : t;
}

/** 0→1 progress of t between a and b. */
export const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
export const easeIO = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** A pointer that glides between points (stage coordinates), for auto-played demos. */
export function Cursor({ x, y, down = false, visible = true }: { x: number; y: number; down?: boolean; visible?: boolean }) {
  return (
    <div className="pointer-events-none absolute left-0 top-0 z-50" style={{ transform: `translate(${x}px, ${y}px)`, opacity: visible ? 1 : 0, transition: "opacity .2s" }}>
      <svg width="30" height="34" viewBox="0 0 30 34" style={{ transform: `scale(${down ? 0.86 : 1})`, transformOrigin: "4px 4px", transition: "transform .12s" }}>
        <path d="M4 3 L4 26 L10 20.5 L14.5 30 L19 28 L14.6 18.8 L22.5 18.5 Z" fill="#24160f" stroke="#fffaf1" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
      {down && <span className="absolute left-[-10px] top-[-10px] h-6 w-6 animate-ping rounded-full bg-red/40" />}
    </div>
  );
}

/** Interpolate along a list of [time, x, y] keyframes. */
export function path(t: number, keys: [number, number, number][]) {
  if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2] };
  for (let i = 1; i < keys.length; i++) {
    const [t1, x1, y1] = keys[i];
    const [t0, x0, y0] = keys[i - 1];
    if (t <= t1) {
      const k = easeIO(prog(t, t0, t1));
      return { x: x0 + (x1 - x0) * k, y: y0 + (y1 - y0) * k };
    }
  }
  const l = keys[keys.length - 1];
  return { x: l[1], y: l[2] };
}
