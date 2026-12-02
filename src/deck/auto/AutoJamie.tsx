"use client";

import { AnimatePresence, motion } from "framer-motion";
import { energyAt, warnings, LOW, type MealPt, type Size } from "@/components/module/teach2";
import { Cursor, path, prog, useSeconds } from "../kit";

/*
  Jamie's day from big idea 5, playing by itself with the module's own energy
  model and warnings: meals are dragged in from the tray, dinner is moved
  earlier and made smaller, and the warnings clear one by one.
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

export function AutoJamie() {
  const t = useSeconds({ loop: LOOP, stillAt: 12 });

  // the script
  const meals: MealPt[] = [{ id: "lunch", t: 12.5, size: "M" }];
  const dinnerT = 21.5 - 2 * prog(t, 6.2, 7.2);
  meals.push({ id: "dinner", t: dinnerT, size: t >= 7.9 ? "M" : "L" });
  if (t >= 2.3) meals.push({ id: "bfast", t: 8, size: "M" });
  if (t >= 4.7) meals.push({ id: "snack", t: 16.25, size: "S" });

  const cur = path(t, [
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
    [7.6, X(19.5) + 120, TRACK_Y + 140],
    [7.9, X(19.5) + 120, TRACK_Y + 140],
    [8.8, 760, 560],
  ]);
  const down = (t > 1.05 && t < 2.3) || (t > 3.5 && t < 4.7) || (t > 6.1 && t < 7.25) || (t > 7.75 && t < 7.95);
  const ghost: Size | null = t > 1.1 && t < 2.3 ? "M" : t > 3.55 && t < 4.7 ? "S" : null;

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

  return (
    <div className="relative" style={{ width: W, height: 640 }}>
      {/* tray */}
      {TRAY.map((c) => (
        <div key={c.k} className="absolute flex items-center gap-3 rounded-2xl bg-tray px-4 py-2.5 shadow-[0_8px_20px_-12px_rgba(60,20,10,.45)] ring-1 ring-line" style={{ left: c.x, top: 0, width: 200 }}>
          <img src={FOOD[c.k]} alt="" className="illus h-12 w-12 object-contain" />
          <span>
            <span className="block text-[17px] font-semibold leading-tight">{NAME[c.k]}</span>
            <span className="block text-[13px] text-muted">{c.sub}</span>
          </span>
        </div>
      ))}

      {/* Jamie at four moments */}
      {moments.map((m) => (
        <div key={m.id} className="absolute -translate-x-1/2" style={{ left: X(m.at), top: 92 }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.img key={m.ok ? "ok" : "no"} src={m.ok ? m.good : m.bad} alt={`${m.label}: ${m.ok ? "doing well" : "struggling"}`} className="illus h-[74px] w-auto" initial={{ opacity: 0, y: 8, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35 }} />
          </AnimatePresence>
          <motion.span className={`absolute -right-3 top-0 grid h-5 w-5 place-items-center rounded-full text-[11px] font-bold text-white ${m.ok ? "bg-ok" : "bg-wrong"}`} key={String(m.ok)} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }}>
            {m.ok ? "✓" : "!"}
          </motion.span>
        </div>
      ))}

      {/* energy */}
      <svg className="absolute left-0 top-0" width={W} height={340}>
        <rect x={PAD} y={170} width={W - 2 * PAD} height={132} rx={10} fill="#efe5d3" />
        <line x1={PAD} x2={W - PAD} y1={300 - LOW * 130} y2={300 - LOW * 130} stroke="var(--red)" strokeDasharray="5 6" strokeWidth="1.5" />
        <path d={d + `L${X(24)},302 L${X(7)},302 Z`} fill="color-mix(in srgb, var(--carb) 22%, transparent)" />
        <path d={d} fill="none" stroke="var(--carb)" strokeWidth="3.2" strokeLinejoin="round" />
        <text x={PAD + 8} y={326} fontSize="13" fill="#76645a">
          Jamie&rsquo;s energy
        </text>
        <text x={W - PAD - 8} y={326} fontSize="13" fill="#a93421" textAnchor="end">
          - - running low
        </text>
      </svg>

      {/* the day */}
      <div className="absolute rounded-2xl bg-tray ring-1 ring-line" style={{ left: PAD, top: TRACK_Y - 20, width: W - 2 * PAD, height: 120 }} />
      {BLOCKS.map((b) => (
        <div key={b.from} className="absolute rounded-xl text-center text-[13px] font-semibold text-muted" style={{ left: X(b.from) + 2, width: X(b.to) - X(b.from) - 4, top: TRACK_Y - 12, height: 104, background: b.c }}>
          <span className="mt-1.5 block">{b.label}</span>
        </div>
      ))}
      {meals.map((m) => (
        <motion.div key={m.id} className="absolute grid -translate-x-1/2 place-items-center" style={{ left: X(m.t), top: TRACK_Y + 40 - PX[m.size] / 2 }} initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 420, damping: 18 }}>
          <span className="absolute -top-6 whitespace-nowrap text-[13px] font-semibold tabular-nums">{fmt(m.t)}</span>
          <motion.span className="grid place-items-center rounded-full bg-cream-2 shadow-[0_6px_14px_-6px_rgba(60,20,10,.5)]" animate={{ width: PX[m.size], height: PX[m.size] }} transition={{ type: "spring", stiffness: 300, damping: 18 }}>
            <img src={FOOD[m.size]} alt={NAME[m.size]} className="illus h-[86%] w-[86%] object-contain" />
          </motion.span>
        </motion.div>
      ))}
      {[7, 9, 11, 13, 15, 17, 19, 21, 23].map((h) => (
        <span key={h} className="absolute -translate-x-1/2 text-[13px] text-muted" style={{ left: X(h), top: TRACK_Y + 108 }}>
          {h === 7 ? "7am" : h === 13 ? "1pm" : ((h + 11) % 12) + 1}
        </span>
      ))}
      {/* size chip shown when dinner is resized */}
      {t > 7.3 && t < 9.2 && (
        <motion.div className="absolute flex gap-1 rounded-full bg-cream-2 p-1 text-[13px] font-semibold" style={{ left: X(19.5) + 40, top: TRACK_Y + 120 }} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>
          {(["S", "M", "L"] as Size[]).map((z) => (
            <span key={z} className={`rounded-full px-2.5 py-0.5 ${(t >= 7.9 ? "M" : "L") === z ? "bg-ink text-white" : "text-ink/60"}`}>
              {NAME[z]}
            </span>
          ))}
        </motion.div>
      )}

      {/* warnings */}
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

      {ghost && <img src={FOOD[ghost]} alt="" className="illus pointer-events-none absolute z-40 h-14 w-14 object-contain opacity-90" style={{ left: cur.x - 20, top: cur.y - 20 }} />}
      <Cursor x={cur.x} y={cur.y} down={down} visible={t < 8.8} />
    </div>
  );
}

function fmt(t: number) {
  const h = Math.floor(t);
  const m = Math.round((t - h) * 60);
  return `${((h + 11) % 12) + 1}:${m.toString().padStart(2, "0")}`;
}
