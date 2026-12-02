"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { energyAt, warnings, LOW, type MealPt, type Size } from "@/components/module/teach2";
import { useStill } from "../kit";

/*
  Jamie's day from lesson 5, playing by itself with the module's own energy
  model and warnings. React only re-renders at the five moments the day
  changes; the pointer, the dragged food, the moving dinner and the energy
  curve are all tweened by framer-motion, so it runs smoothly.
*/

const W = 860;
const PAD = 24;
const X = (t: number) => PAD + ((t - 7) / 17) * (W - 2 * PAD);
const FOOD: Record<Size, string> = { S: "/food/banana.webp", M: "/food/meal.webp", L: "/food/pasta.webp" };
const NAME: Record<Size, string> = { S: "Snack", M: "Meal", L: "Big meal" };
const PX: Record<Size, number> = { S: 50, M: 60, L: 72 };
const TRAY: { k: Size; sub: string; x: number }[] = [
  { k: "S", sub: "a banana, yogurt", x: 0 },
  { k: "M", sub: "a normal plate", x: 215 },
  { k: "L", sub: "a huge plate", x: 430 },
];
const BLOCKS = [
  { from: 9, to: 12, label: "Class", c: "#eee5d3" },
  { from: 13, to: 16, label: "Class", c: "#eee5d3" },
  { from: 17, to: 19, label: "Practice", c: "#f6ded4" },
  { from: 23, to: 24, label: "Sleep", c: "#e2dbd2" },
];
const ART = { focused: "/art/jamie-focused.webp", tired: "/art/jamie-tired.webp", run: "/art/jamie-run.webp", exhausted: "/art/jamie-exhausted.webp", sleep: "/art/jamie-sleep.webp", full: "/art/jamie-full.webp" };
const TRACK_Y = 360;
const LOOP = 15;

type Day = { bfast: boolean; snack: boolean; dinnerT: number; dinner: Size; chip: boolean };
const START: Day = { bfast: false, snack: false, dinnerT: 21.5, dinner: "L", chip: false };
const FINAL: Day = { bfast: true, snack: true, dinnerT: 19.5, dinner: "M", chip: false };
const EVENTS: [number, Partial<Day>][] = [
  [2.3, { bfast: true }],
  [4.7, { snack: true }],
  [6.2, { dinnerT: 19.5 }],
  [7.3, { chip: true }],
  [7.9, { dinner: "M" }],
  [9.3, { chip: false }],
];

// pointer keyframes: [time, x, y]
const KEYS: [number, number, number][] = [
  [0, 700, 520],
  [0.8, 315, 40],
  [1.2, 315, 40],
  [2.2, X(8), TRACK_Y + 40],
  [2.7, X(8), TRACK_Y + 40],
  [3.3, 100, 40],
  [3.6, 100, 40],
  [4.6, X(16.25), TRACK_Y + 40],
  [5.2, X(16.25), TRACK_Y + 40],
  [6.0, X(21.5), TRACK_Y + 40],
  [6.2, X(21.5), TRACK_Y + 40],
  [7.2, X(19.5), TRACK_Y + 40],
  [7.6, X(19.5) + 110, TRACK_Y + 130],
  [7.9, X(19.5) + 110, TRACK_Y + 130],
  [8.8, 760, 560],
  [LOOP, 760, 560],
];
const times = KEYS.map((k) => k[0] / LOOP);
const span = (a: number, b: number) => KEYS.map((k) => (k[0] > a && k[0] < b ? 1 : 0));

function useDay(): Day {
  const still = useStill();
  const [day, setDay] = useState<Day>(still ? FINAL : START);
  useEffect(() => {
    if (still) return;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const run = () => {
      setDay(START);
      timers = EVENTS.map(([at, patch]) => setTimeout(() => setDay((d) => ({ ...d, ...patch })), at * 1000));
      timers.push(setTimeout(run, LOOP * 1000));
    };
    run();
    return () => timers.forEach(clearTimeout);
  }, [still]);
  return day;
}

export function AutoJamie() {
  const still = useStill();
  const day = useDay();
  const meals: MealPt[] = [
    { id: "lunch", t: 12.5, size: "M" },
    { id: "dinner", t: day.dinnerT, size: day.dinner },
    ...(day.bfast ? [{ id: "bfast", t: 8, size: "M" as Size }] : []),
    ...(day.snack ? [{ id: "snack", t: 16.25, size: "S" as Size }] : []),
  ];
  const ws = warnings(meals);
  const has = (id: string) => ws.some((w) => w.id === id || w.id.startsWith(id));
  const moments = [
    { id: "am", at: 10.5, label: "Morning class", ok: !has("am"), good: ART.focused, bad: ART.tired },
    { id: "pm", at: 14.5, label: "Afternoon class", ok: !has("pm") && !has("heavy"), good: ART.focused, bad: ART.tired },
    { id: "practice", at: 18, label: "Practice", ok: !has("practice"), good: ART.run, bad: ART.exhausted },
    { id: "late", at: 23.2, label: "Bedtime", ok: !has("late") && !has("gap"), good: ART.sleep, bad: ART.full },
  ];
  let d = "";
  for (let h = 7; h <= 24; h += 0.25) d += `${d ? "L" : "M"}${X(h).toFixed(1)},${(300 - energyAt(h, meals) * 130).toFixed(1)} `;
  const loopT = { duration: LOOP, times, repeat: Infinity, ease: "easeInOut" as const };

  return (
    <div className="relative" style={{ width: W, height: 640 }}>
      {TRAY.map((c) => (
        <div key={c.k} className="card absolute flex items-center gap-3 rounded-2xl px-4 py-2.5" style={{ left: c.x, top: 0, width: 200 }}>
          <img src={FOOD[c.k]} alt="" className="illus h-12 w-12 object-contain" />
          <span>
            <span className="block text-[17px] font-semibold leading-tight">{NAME[c.k]}</span>
            <span className="block text-[13px] text-muted">{c.sub}</span>
          </span>
        </div>
      ))}

      {moments.map((m) => (
        <div key={m.id} className="absolute -translate-x-1/2" style={{ left: X(m.at), top: 92 }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.img key={m.ok ? "ok" : "no"} src={m.ok ? m.good : m.bad} alt={`${m.label}: ${m.ok ? "doing well" : "struggling"}`} className="illus h-[74px] w-auto" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }} />
          </AnimatePresence>
          <motion.span key={String(m.ok)} className={`absolute -right-3 top-0 grid h-5 w-5 place-items-center rounded-full text-[11px] font-bold text-white ${m.ok ? "bg-ok" : "bg-wrong"}`} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }}>
            {m.ok ? "✓" : "!"}
          </motion.span>
        </div>
      ))}

      <svg className="absolute left-0 top-0" width={W} height={340}>
        <rect x={PAD} y={170} width={W - 2 * PAD} height={132} rx={10} fill="#efe5d3" />
        <line x1={PAD} x2={W - PAD} y1={300 - LOW * 130} y2={300 - LOW * 130} stroke="var(--red)" strokeDasharray="5 6" strokeWidth="1.5" />
        <motion.path initial={false} animate={{ d: d + `L${X(24)},302 L${X(7)},302 Z` }} transition={{ duration: 0.7, ease: "easeInOut" }} fill="color-mix(in srgb, var(--carb) 22%, transparent)" />
        <motion.path initial={false} animate={{ d }} transition={{ duration: 0.7, ease: "easeInOut" }} fill="none" stroke="var(--carb)" strokeWidth="3.2" strokeLinejoin="round" />
        <text x={PAD + 8} y={326} fontSize="13" fill="#76645a">
          Jamie&rsquo;s energy
        </text>
        <text x={W - PAD - 8} y={326} fontSize="13" fill="#a93421" textAnchor="end">
          - - running low
        </text>
      </svg>

      <div className="absolute rounded-2xl bg-tray" style={{ left: PAD, top: TRACK_Y - 20, width: W - 2 * PAD, height: 120, boxShadow: "inset 0 0 0 1px rgba(36,22,15,.08)" }} />
      {BLOCKS.map((b) => (
        <div key={b.from} className="absolute rounded-xl text-center text-[13px] font-semibold text-muted" style={{ left: X(b.from) + 2, width: X(b.to) - X(b.from) - 4, top: TRACK_Y - 12, height: 104, background: b.c }}>
          <span className="mt-1.5 block">{b.label}</span>
        </div>
      ))}
      {meals.map((m) => (
        <motion.div key={m.id} className="absolute top-0 grid place-items-center" style={{ top: TRACK_Y + 40, marginLeft: -36, width: 72 }} initial={{ left: X(m.t), scale: 0.3, opacity: 0, y: "-50%" }} animate={{ left: X(m.t), scale: 1, opacity: 1, y: "-50%" }} transition={{ left: { duration: 1, ease: "easeInOut" }, default: { type: "spring", stiffness: 420, damping: 18 } }}>
          <span className="absolute -top-6 whitespace-nowrap text-[13px] font-semibold tabular-nums">{fmt(m.t)}</span>
          <motion.span className="grid place-items-center rounded-full bg-cream-2 shadow-[0_6px_14px_-6px_rgba(60,20,10,.5)]" initial={false} animate={{ width: PX[m.size], height: PX[m.size] }} transition={{ type: "spring", stiffness: 300, damping: 18 }}>
            <img src={FOOD[m.size]} alt={NAME[m.size]} className="illus h-[86%] w-[86%] object-contain" />
          </motion.span>
        </motion.div>
      ))}
      {[7, 9, 11, 13, 15, 17, 19, 21, 23].map((h) => (
        <span key={h} className="absolute -translate-x-1/2 text-[13px] text-muted" style={{ left: X(h), top: TRACK_Y + 108 }}>
          {h === 7 ? "7am" : h === 13 ? "1pm" : ((h + 11) % 12) + 1}
        </span>
      ))}

      <ul className="absolute grid gap-1.5" style={{ left: PAD, top: TRACK_Y + 150, width: W - 2 * PAD }}>
        <AnimatePresence initial={false}>
          {ws.slice(0, 3).map((w) => (
            <motion.li key={w.id} layout initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 30, transition: { duration: 0.3 } }} className="flex items-center gap-2.5 rounded-xl bg-wrong-tint px-3.5 py-2 text-[15px]">
              <span className="h-2 w-2 shrink-0 rounded-full bg-wrong" />
              {w.text}
            </motion.li>
          ))}
          {ws.length === 0 && (
            <motion.li key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2.5 rounded-xl bg-ok-tint px-3.5 py-2 text-[15px] font-semibold">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-ok text-[11px] text-white">✓</span>
              No warnings. Jamie has fuel for class and practice, and sleeps well.
            </motion.li>
          )}
        </AnimatePresence>
      </ul>

      {!still && (
        <>
          {/* dragged foods follow the pointer */}
          <motion.img src={FOOD.M} alt="" className="illus pointer-events-none absolute left-0 top-0 z-40 h-14 w-14 object-contain" animate={{ x: KEYS.map((k) => k[1] - 20), y: KEYS.map((k) => k[2] - 20), opacity: span(1.1, 2.3) }} transition={loopT} />
          <motion.img src={FOOD.S} alt="" className="illus pointer-events-none absolute left-0 top-0 z-40 h-14 w-14 object-contain" animate={{ x: KEYS.map((k) => k[1] - 20), y: KEYS.map((k) => k[2] - 20), opacity: span(3.55, 4.7) }} transition={loopT} />
          <motion.svg width="30" height="34" viewBox="0 0 30 34" className="pointer-events-none absolute left-0 top-0 z-50" animate={{ x: KEYS.map((k) => k[1]), y: KEYS.map((k) => k[2]), opacity: KEYS.map((k) => (k[0] >= 8.8 ? 0 : 1)) }} transition={loopT}>
            <path d="M4 3 L4 26 L10 20.5 L14.5 30 L19 28 L14.6 18.8 L22.5 18.5 Z" fill="#24160f" stroke="#fffaf1" strokeWidth="2.2" strokeLinejoin="round" />
          </motion.svg>
        </>
      )}

      {/* size control, shown while dinner is being changed */}
      <AnimatePresence>
        {day.chip && (
          <motion.div key="size" className="absolute flex gap-1 rounded-full bg-cream-2 p-1 text-[13px] font-semibold" style={{ left: X(19.5) + 40, top: TRACK_Y + 120 }} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {(["S", "M", "L"] as Size[]).map((z) => (
              <span key={z} className={`rounded-full px-2.5 py-0.5 ${day.dinner === z ? "bg-ink text-white" : "text-ink/60"}`}>
                {NAME[z]}
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function fmt(t: number) {
  const h = Math.floor(t);
  const m = Math.round((t - h) * 60);
  return `${((h + 11) % 12) + 1}:${m.toString().padStart(2, "0")}`;
}
