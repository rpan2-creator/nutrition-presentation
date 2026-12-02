"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";

export const EASE = [0.3, 0.7, 0.2, 1] as const;

/** True inside presenter thumbnails: everything renders its final frame and nothing ticks. */
export const StillCtx = createContext(false);
export const useStill = () => useContext(StillCtx);

/* ── one shared ticker for every auto-played demo on screen ──
   A single requestAnimationFrame loop at ~25 fps; components subscribe to it,
   so a slide with seven small demos still runs one loop, not seven. */
type Sub = (now: number) => void;
const subs = new Set<Sub>();
let raf = 0;
let last = 0;
function loop(now: number) {
  if (now - last >= 40) {
    last = now;
    subs.forEach((f) => f(now));
  }
  raf = subs.size ? requestAnimationFrame(loop) : 0;
}
function subscribe(f: Sub) {
  subs.add(f);
  if (!raf) raf = requestAnimationFrame(loop);
  return () => {
    subs.delete(f);
  };
}

/** Seconds since mount, from the shared ticker. `loop` wraps it; stills return `stillAt`. */
export function useSeconds({ loop: wrap, stillAt = 999 }: { loop?: number; stillAt?: number } = {}) {
  const still = useStill();
  const reduce = useReducedMotion();
  const [t, setT] = useState(0);
  useEffect(() => {
    if (still || reduce) return;
    const t0 = performance.now();
    return subscribe((now) => setT((now - t0) / 1000));
  }, [still, reduce]);
  if (still || reduce) return wrap ? Math.min(stillAt, wrap - 0.01) : stillAt;
  return wrap ? t % wrap : t;
}

/** A counter that goes up by one every `ms` (cheap: one state change per step). */
export function useCount(ms: number, startAfter = 0) {
  const still = useStill();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (still) return;
    let iv: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => {
      setN(1);
      iv = setInterval(() => setN((x) => x + 1), ms);
    }, startAfter * 1000);
    return () => {
      clearTimeout(t);
      if (iv) clearInterval(iv);
    };
  }, [ms, startAfter, still]);
  return still ? 9999 : n;
}

/** Becomes true once, `at` seconds after mount. */
export function useOn(at: number) {
  const still = useStill();
  const [on, setOn] = useState(at <= 0);
  useEffect(() => {
    if (still || at <= 0) return;
    const t = setTimeout(() => setOn(true), at * 1000);
    return () => clearTimeout(t);
  }, [at, still]);
  return still || on;
}

/** Fades and rises in on its own `at` seconds after the slide opens. GPU-only (opacity + transform). */
export function At({ at, children, className = "", y = 14, x = 0, style }: { at: number; children: React.ReactNode; className?: string; y?: number; x?: number; style?: React.CSSProperties }) {
  const still = useStill();
  return (
    <motion.div className={className} style={style} initial={still ? false : { opacity: 0, y, x }} animate={{ opacity: 1, y: 0, x: 0 }} transition={{ duration: 0.5, delay: at, ease: EASE }}>
      {children}
    </motion.div>
  );
}

/** A number that counts up once. Screen readers and stills get the final value. */
export function CountUp({ to, from = 0, decimals = 0, run = true, duration = 1.1, delay = 0, suffix = "" }: { to: number; from?: number; decimals?: number; run?: boolean; duration?: number; delay?: number; suffix?: string }) {
  const still = useStill();
  const reduce = useReducedMotion();
  const mv = useMotionValue(from);
  const [v, setV] = useState(still || reduce ? to : from);
  useEffect(() => {
    if (still || reduce) {
      setV(to);
      return;
    }
    if (!run) return;
    const c = animate(mv, to, { duration, delay, ease: EASE, onUpdate: (x) => setV(x) });
    return () => c.stop();
  }, [run, to, duration, delay, reduce, still, mv]);
  return (
    <>
      <span aria-hidden className="tabular-nums">
        {v.toFixed(decimals)}
        {suffix}
      </span>
      <span className="sr-only">
        {to.toFixed(decimals)}
        {suffix}
      </span>
    </>
  );
}

/** A horizontal bar that grows from 0 when `run`. */
export function GrowBar({ value, max = 100, color, run = true, delay = 0, height = 18, track = "color-mix(in srgb, var(--ink) 7%, transparent)", radius = 6 }: { value: number; max?: number; color: string; run?: boolean; delay?: number; height?: number; track?: string; radius?: number }) {
  const still = useStill();
  const w = `${Math.max(0.8, (value / max) * 100)}%`;
  return (
    <div className="relative w-full overflow-hidden" style={{ height, background: track, borderRadius: radius }}>
      <motion.div className="absolute inset-y-0 left-0" style={{ background: color, borderRadius: radius }} initial={still ? { width: w } : { width: "0%" }} animate={{ width: run || still ? w : "0%" }} transition={{ duration: 0.9, delay: run ? delay : 0, ease: EASE }} />
    </div>
  );
}

/** 0→1 progress of t between a and b. */
export const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
export const easeIO = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** A pointer that glides between points, for auto-played demos. */
export function Cursor({ x, y, down = false, visible = true }: { x: number; y: number; down?: boolean; visible?: boolean }) {
  return (
    <div className="pointer-events-none absolute left-0 top-0 z-50 will-change-transform" style={{ transform: `translate3d(${x}px, ${y}px, 0)`, opacity: visible ? 1 : 0, transition: "opacity .2s" }}>
      <svg width="30" height="34" viewBox="0 0 30 34" style={{ transform: `scale(${down ? 0.86 : 1})`, transformOrigin: "4px 4px", transition: "transform .12s" }}>
        <path d="M4 3 L4 26 L10 20.5 L14.5 30 L19 28 L14.6 18.8 L22.5 18.5 Z" fill="#24160f" stroke="#fffaf1" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
      {down && <span className="absolute left-[-10px] top-[-10px] h-6 w-6 animate-ping rounded-full bg-red/40" />}
    </div>
  );
}

/** Interpolate along [time, x, y] keyframes. */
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
