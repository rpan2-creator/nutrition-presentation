"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStill } from "../kit";

/*
  The same Try-it task ("Jamie's exam breakfast") played in both versions on
  one clock. Both build the same plate and lock it in. A gets feedback at
  once. B first writes one sentence, then gets the same feedback, then ticks
  which of the expert's key points it made. React re-renders only when the
  step changes; the pointer and the curve are tweened by framer-motion.
*/

const FOODS = [
  { id: "bagel-jam", label: "Bagel + jam" },
  { id: "orange-juice", label: "Orange juice" },
  { id: "doughnut", label: "Doughnut" },
  { id: "oatmeal", label: "Oatmeal" },
  { id: "milk", label: "Glass of milk" },
  { id: "peanut-butter", label: "Peanut butter" },
  { id: "egg", label: "Two eggs" },
  { id: "banana", label: "Banana" },
];
const PICKS = ["oatmeal", "milk", "banana"];
const CARD = 76;
const GAP = 8;
const cardX = (id: string) => FOODS.findIndex((f) => f.id === id) * (CARD + GAP) + CARD / 2;
const ROW_Y = 128;
const PLATE = { x: 150, y: 300 };
const LOCK = { x: 92, y: 452 };
const SENTENCE = "Oatmeal is the fuel, and the milk's protein slows it down so it lasts until noon.";
const POINTS = ["Keeps a carbohydrate for fuel", "Adds protein, fat or fiber so it digests slowly", "So the energy lasts the full three hours"];
const LOOP = 17;

type S = { added: number; locked: boolean; writing: boolean; fb: boolean; why: boolean; ticks: number; done: boolean };
const START: S = { added: 0, locked: false, writing: false, fb: false, why: false, ticks: 0, done: false };
const FINAL: S = { added: 3, locked: true, writing: false, fb: true, why: true, ticks: 2, done: true };

function events(B: boolean): [number, Partial<S>][] {
  const base: [number, Partial<S>][] = [
    [1.5, { added: 1 }],
    [2.8, { added: 2 }],
    [4.0, { added: 3 }],
    [4.6, { locked: true }],
  ];
  return B
    ? [...base, [4.8, { writing: true }], [9.0, { writing: false, fb: true }], [10.4, { why: true }], [11.4, { ticks: 1 }], [12.0, { ticks: 2 }], [12.6, { done: true }]]
    : [...base, [4.8, { fb: true }], [6.2, { why: true }], [6.4, { done: true }]];
}
function keys(B: boolean): [number, number, number][] {
  const base: [number, number, number][] = [
    [0, 560, 420],
    [0.7, cardX("oatmeal"), ROW_Y + 30],
    [1.0, cardX("oatmeal"), ROW_Y + 30],
    [1.5, PLATE.x, PLATE.y],
    [1.9, cardX("milk"), ROW_Y + 30],
    [2.2, cardX("milk"), ROW_Y + 30],
    [2.8, PLATE.x + 30, PLATE.y - 10],
    [3.2, cardX("banana"), ROW_Y + 30],
    [3.5, cardX("banana"), ROW_Y + 30],
    [4.0, PLATE.x - 20, PLATE.y + 10],
    [4.4, LOCK.x, LOCK.y],
    [4.7, LOCK.x, LOCK.y],
  ];
  const tail: [number, number, number][] = B
    ? [[5.2, 520, 560], [8.4, 520, 560], [8.8, 80, 578], [9.1, 80, 578], [10.9, 28, 560], [11.4, 28, 560], [11.8, 28, 583], [12.1, 28, 583], [13.0, 600, 700], [LOOP, 600, 700]]
    : [[5.6, 600, 700], [LOOP, 600, 700]];
  return [...base, ...tail];
}

function useSteps(B: boolean): S {
  const still = useStill();
  const [s, setS] = useState<S>(still ? FINAL : START);
  useEffect(() => {
    if (still) return;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const run = () => {
      setS(START);
      timers = events(B).map(([at, p]) => setTimeout(() => setS((x) => ({ ...x, ...p })), at * 1000));
      timers.push(setTimeout(run, LOOP * 1000));
    };
    run();
    return () => timers.forEach(clearTimeout);
  }, [B, still]);
  return s;
}

/** Typing, in its own small component so only this text re-renders. */
function Typing() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setN((x) => Math.min(SENTENCE.length, x + 2)), 80);
    return () => clearInterval(iv);
  }, []);
  return (
    <>
      {SENTENCE.slice(0, n)}
      <span className="ml-0.5 inline-block h-[18px] w-[2px] translate-y-[3px] animate-pulse bg-ink" />
    </>
  );
}

/** Time-on-task chip that stops when the task is done. */
function Clock({ doneAt, done }: { doneAt: number; done: boolean }) {
  const still = useStill();
  const [t, setT] = useState(0);
  useEffect(() => {
    if (still || done) return;
    const t0 = performance.now();
    const iv = setInterval(() => setT((performance.now() - t0) / 1000), 100);
    return () => clearInterval(iv);
  }, [still, done]);
  return <>{(still || done ? doneAt : Math.min(t, doneAt)).toFixed(1)} s</>;
}

export function AutoAB({ version }: { version: "A" | "B" }) {
  const still = useStill();
  const B = version === "B";
  const s = useSteps(B);
  const k = keys(B);
  const added = PICKS.slice(0, s.added);
  const doneAt = B ? 12.6 : 6.4;
  const loopT = { duration: LOOP, times: k.map((x) => x[0] / LOOP), repeat: Infinity, ease: "easeInOut" as const };
  const carry = (a: number, b: number) => k.map((x) => (x[0] > a && x[0] < b ? 1 : 0));

  return (
    <div className="relative h-[640px] w-[680px] text-ink">
      <div className="flex items-start gap-3 rounded-2xl bg-cream-2 px-4 py-3">
        <img src="/art/jamie-focused.webp" alt="" className="illus h-16 w-16 rounded-full bg-tray object-cover object-top" />
        <div>
          <p className="text-[13px] font-semibold text-red-2">Jamie, the morning of a 9 am to 12 pm exam</p>
          <p className="mt-0.5 text-[17px] font-bold leading-snug">Build Jamie&rsquo;s breakfast: drag up to three things onto the plate.</p>
        </div>
        <span className="ml-auto mt-1 whitespace-nowrap rounded-full bg-tray px-3 py-1 text-[13px] font-semibold tabular-nums text-muted">
          <Clock key={String(s.added === 0 && !s.locked)} doneAt={doneAt} done={s.done} />
        </span>
      </div>

      <div className="absolute left-0 flex" style={{ top: ROW_Y - 20, gap: GAP }}>
        {FOODS.map((f) => (
          <div key={f.id} className={`flex flex-col items-center rounded-xl bg-tray px-1 py-1.5 transition-opacity ${added.includes(f.id) ? "opacity-35" : ""}`} style={{ width: CARD, boxShadow: "inset 0 0 0 1px rgba(36,22,15,.08)" }}>
            <img src={`/food/${f.id}.webp`} alt="" className="illus h-11 w-11 object-contain" />
            <span className="mt-0.5 text-center text-[11px] font-semibold leading-tight">{f.label}</span>
          </div>
        ))}
      </div>

      <div className="absolute" style={{ left: PLATE.x - 125, top: PLATE.y - 80 }}>
        <img src="/food/plate.webp" alt="" className="illus w-[250px]" />
        {added.map((id, i) => (
          <motion.img key={id} src={`/food/${id}.webp`} alt={id} className="illus absolute h-[78px] w-[78px] object-contain" style={{ left: [36, 120, 80][i], top: [22, 14, 58][i] }} initial={{ scale: 0.4, opacity: 0, y: -20 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 420, damping: 16 }} />
        ))}
        <span className="absolute left-1/2 top-[150px] -translate-x-1/2 whitespace-nowrap rounded-full bg-tray px-2.5 py-0.5 text-[12px] font-semibold" style={{ boxShadow: "inset 0 0 0 1px rgba(36,22,15,.1)" }}>
          {added.length} / 3 on the plate
        </span>
      </div>

      <div className="absolute right-0 rounded-2xl bg-night px-4 py-3 text-[#f8f1e4]" style={{ top: 205, width: 380, height: 205 }}>
        <div className="flex justify-between text-[12px] text-[#f8f1e4]/60">
          <span>Jamie&rsquo;s energy, 8 am to noon</span>
          <span>exam 9 to 12</span>
        </div>
        <svg viewBox="0 0 300 120" className="mt-1 h-[118px] w-full">
          <rect x={75} y={0} width={225} height={118} fill="rgba(253,251,238,.06)" />
          <line x1="0" x2="300" y1={86} y2={86} stroke="#e9c9a8" strokeDasharray="4 5" />
          {s.fb ? (
            <motion.path d="M0,104 L35,60 L70,36 L120,30 L170,32 L220,38 L260,46 L300,54" fill="none" stroke="#9fd39a" strokeWidth="3.4" strokeLinecap="round" initial={{ pathLength: still ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: "easeInOut" }} />
          ) : (
            <text x="150" y="64" textAnchor="middle" fontSize="11" fill="rgba(253,251,238,.55)">
              {B && s.locked ? "Write first, then see how it went" : "Lock in to play Jamie's morning"}
            </text>
          )}
        </svg>
        {s.why && (
          <motion.p className="mt-1 flex items-center gap-2 text-[14px]" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
            <img src="/art/jamie-focused.webp" alt="" className="illus h-9 w-9" />
            11:30, still focused on the last question.
          </motion.p>
        )}
      </div>

      <div className="absolute inset-x-0" style={{ top: LOCK.y - 22 }}>
        {!s.locked && (
          <span className="inline-flex rounded-full bg-ink px-5 py-2.5 text-[15px] font-semibold text-porcelain transition-opacity" style={{ opacity: s.added === 3 ? 1 : 0.35 }}>
            Lock in my answer
          </span>
        )}
        <AnimatePresence mode="wait">
          {s.writing && (
            <motion.div key="write" className="relative rounded-2xl border-2 border-red/30 bg-porcelain p-4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <p className="flex items-center gap-2 text-[16px] font-semibold">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-red text-[12px] text-white">✎</span>
                Which idea does your choice use, and why does it help here?
              </p>
              <div className="mt-2 min-h-[64px] rounded-xl border border-line bg-tray px-3 py-2 text-[16px] leading-snug">
                <Typing />
              </div>
              <span className="mt-2 inline-flex rounded-full bg-ink px-4 py-2 text-[14px] font-semibold text-porcelain">See how it went</span>
            </motion.div>
          )}
          {s.fb && (
            <motion.div key="fb" className="grid gap-2" initial={still ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <p className="flex items-center gap-2 rounded-xl bg-ok-tint px-3.5 py-2 text-[16px] font-semibold">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-ok text-[12px] text-white">✓</span>
                Jamie stays sharp until noon
              </p>
              {s.why && (
                <motion.div className="rounded-2xl bg-cream-2 px-4 py-3" initial={still ? false : { opacity: 0 }} animate={{ opacity: 1 }}>
                  {B && <p className="mb-1.5 text-[13px] text-muted">You wrote: &ldquo;{SENTENCE}&rdquo;</p>}
                  <p className="text-[14px] font-semibold">{B ? "Which of these did your explanation say?" : "Key points"}</p>
                  <ul className="mt-1.5 grid gap-1">
                    {POINTS.map((p, i) => (
                      <li key={p} className="flex items-center gap-2 text-[14px]">
                        {B ? (
                          <motion.span className={`grid h-[18px] w-[18px] place-items-center rounded-[5px] border-[1.6px] text-[11px] text-white ${s.ticks > i ? "border-ink bg-ink" : "border-ink/40 bg-tray"}`} animate={{ scale: s.ticks === i + 1 ? [1, 1.25, 1] : 1 }}>
                            {s.ticks > i ? "✓" : ""}
                          </motion.span>
                        ) : (
                          <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                        )}
                        {p}
                      </li>
                    ))}
                    {B && (
                      <li className="flex items-center gap-2 text-[14px] text-muted">
                        <span className="h-[18px] w-[18px] rounded-[5px] border-[1.6px] border-ink/40 bg-tray" />
                        None of these
                      </li>
                    )}
                  </ul>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {s.done && (
        <motion.span className="absolute bottom-0 right-0 rounded-full bg-ink px-3 py-1 text-[13px] font-semibold text-porcelain" initial={still ? false : { opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
          Done in {doneAt.toFixed(1)} s
        </motion.span>
      )}

      {!still && (
        <>
          {PICKS.map((id, i) => (
            <motion.img key={id} src={`/food/${id}.webp`} alt="" className="illus pointer-events-none absolute left-0 top-0 z-40 h-14 w-14 object-contain" animate={{ x: k.map((p) => p[1] - 18), y: k.map((p) => p[2] - 18), opacity: carry([0.95, 2.15, 3.45][i], [1.5, 2.8, 4.0][i]) }} transition={loopT} />
          ))}
          <motion.svg width="30" height="34" viewBox="0 0 30 34" className="pointer-events-none absolute left-0 top-0 z-50" animate={{ x: k.map((p) => p[1]), y: k.map((p) => p[2]), opacity: k.map((p) => (p[0] >= (B ? 13 : 5.6) ? 0 : 1)) }} transition={loopT}>
            <path d="M4 3 L4 26 L10 20.5 L14.5 30 L19 28 L14.6 18.8 L22.5 18.5 Z" fill="#24160f" stroke="#fffaf1" strokeWidth="2.2" strokeLinejoin="round" />
          </motion.svg>
        </>
      )}
    </div>
  );
}
