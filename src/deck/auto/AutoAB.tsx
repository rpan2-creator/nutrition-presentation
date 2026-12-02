"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Cursor, path, prog, useSeconds } from "../kit";

/*
  The same Try-it task ("Jamie's exam breakfast") played in both versions on
  one clock. Both learners build the same plate and press the same button.
  A gets feedback at once. B first writes one sentence, then gets the same
  feedback, then ticks which of the expert's key points the sentence made.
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
export const LOOP_AB = 17;

export function AutoAB({ version }: { version: "A" | "B" }) {
  const t = useSeconds({ loop: LOOP_AB, stillAt: 14.5 });
  const B = version === "B";

  const added = PICKS.filter((_, i) => t >= [1.5, 2.8, 4.0][i]);
  const cur = path(t, [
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
    ...(B
      ? ([
          [5.2, 520, 560],
          [8.4, 520, 560],
          [8.8, 80, 578],
          [9.1, 80, 578],
          [10.9, 28, 560],
          [11.4, 28, 560],
          [11.8, 28, 583],
          [12.1, 28, 583],
          [13.0, 600, 700],
        ] as [number, number, number][])
      : ([[5.6, 600, 700]] as [number, number, number][])),
  ]);
  const down = (t > 0.95 && t < 1.5) || (t > 2.15 && t < 2.8) || (t > 3.45 && t < 4.0) || (t > 4.5 && t < 4.75) || (B && ((t > 8.95 && t < 9.15) || (t > 11.25 && t < 11.45) || (t > 11.95 && t < 12.15)));
  const carrying = t > 0.95 && t < 1.5 ? "oatmeal" : t > 2.15 && t < 2.8 ? "milk" : t > 3.45 && t < 4.0 ? "banana" : null;

  const locked = t >= 4.6;
  const writing = B && t >= 4.8 && t < 9.0;
  const typed = B ? SENTENCE.slice(0, Math.floor(SENTENCE.length * prog(t, 5.2, 8.3))) : "";
  const fbAt = B ? 9.0 : 4.8;
  const revealed = t >= fbAt;
  const curve = prog(t, fbAt, fbAt + 1.5);
  const why = t >= fbAt + 1.4;
  const ticks = B ? [t >= 11.4, t >= 12.0, false] : [];
  const doneAt = B ? 12.6 : 6.4;
  const clock = Math.min(t, doneAt);

  return (
    <div className="relative h-[640px] w-[680px] text-ink">
      {/* scenario */}
      <div className="flex items-start gap-3 rounded-2xl bg-cream-2 px-4 py-3">
        <img src="/art/jamie-focused.webp" alt="" className="illus h-16 w-16 rounded-full bg-tray object-cover object-top" />
        <div>
          <p className="text-[13px] font-semibold text-red-2">Jamie, the morning of a 9 am to 12 pm exam</p>
          <p className="mt-0.5 text-[17px] font-bold leading-snug">Build Jamie&rsquo;s breakfast: drag up to three things onto the plate.</p>
        </div>
        <span className="ml-auto mt-1 whitespace-nowrap rounded-full bg-tray px-3 py-1 text-[13px] font-semibold tabular-nums text-muted">{clock.toFixed(1)} s</span>
      </div>

      {/* food row */}
      <div className="absolute left-0 flex" style={{ top: ROW_Y - 20, gap: GAP }}>
        {FOODS.map((f) => {
          const used = added.includes(f.id);
          return (
            <div key={f.id} className={`flex flex-col items-center rounded-xl bg-tray px-1 py-1.5 ring-1 transition ${used ? "opacity-35 ring-line" : "ring-line"}`} style={{ width: CARD }}>
              <img src={`/food/${f.id}.webp`} alt="" className="illus h-11 w-11 object-contain" />
              <span className="mt-0.5 text-center text-[11px] font-semibold leading-tight">{f.label}</span>
            </div>
          );
        })}
      </div>

      {/* plate */}
      <div className="absolute" style={{ left: PLATE.x - 125, top: PLATE.y - 80 }}>
        <img src="/food/plate.webp" alt="" className="illus w-[250px]" />
        {added.map((id, i) => (
          <motion.img
            key={id}
            src={`/food/${id}.webp`}
            alt={id}
            className="illus absolute h-[78px] w-[78px] object-contain"
            style={{ left: [36, 120, 80][i], top: [22, 14, 58][i] }}
            initial={{ scale: 0.4, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 16 }}
          />
        ))}
        <span className="absolute left-1/2 top-[150px] -translate-x-1/2 whitespace-nowrap rounded-full bg-tray px-2.5 py-0.5 text-[12px] font-semibold ring-1 ring-line">{added.length} / 3 on the plate</span>
      </div>

      {/* Jamie's morning */}
      <div className="absolute right-0 rounded-2xl bg-night px-4 py-3 text-[#f8f1e4]" style={{ top: 205, width: 380, height: 205 }}>
        <div className="flex justify-between text-[12px] text-[#f8f1e4]/60">
          <span>Jamie&rsquo;s energy, 8 am to noon</span>
          <span>exam 9 to 12</span>
        </div>
        <svg viewBox="0 0 300 120" className="mt-1 h-[118px] w-full">
          <rect x={75} y={0} width={225} height={118} fill="rgba(253,251,238,.06)" />
          <line x1="0" x2="300" y1={86} y2={86} stroke="#e9c9a8" strokeDasharray="4 5" />
          {revealed ? (
            <path d="M0,104 L35,60 L70,36 L120,30 L170,32 L220,38 L260,46 L300,54" fill="none" stroke="#9fd39a" strokeWidth="3.4" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - curve} />
          ) : (
            <text x="150" y="64" textAnchor="middle" fontSize="11" fill="rgba(253,251,238,.55)">
              {B && locked ? "Write first, then see how it went" : "Lock in to play Jamie's morning"}
            </text>
          )}
        </svg>
        {why && (
          <motion.p className="mt-1 flex items-center gap-2 text-[14px]" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
            <img src="/art/jamie-focused.webp" alt="" className="illus h-9 w-9" />
            11:30, still focused on the last question.
          </motion.p>
        )}
      </div>

      {/* action and feedback area */}
      <div className="absolute inset-x-0" style={{ top: LOCK.y - 22 }}>
        {!locked && (
          <span className="inline-flex rounded-full bg-ink px-5 py-2.5 text-[15px] font-semibold text-porcelain" style={{ opacity: added.length === 3 ? 1 : 0.35 }}>
            Lock in my answer
          </span>
        )}
        <AnimatePresence mode="wait">
          {writing && (
            <motion.div key="write" className="relative rounded-2xl border-2 border-red/30 bg-porcelain p-4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }}>
              <p className="flex items-center gap-2 text-[16px] font-semibold">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-red text-[12px] text-white">✎</span>
                Which idea does your choice use, and why does it help here?
              </p>
              <div className="mt-2 min-h-[64px] rounded-xl border border-line bg-tray px-3 py-2 text-[16px] leading-snug">
                {typed}
                <span className="ml-0.5 inline-block h-[18px] w-[2px] translate-y-[3px] animate-pulse bg-ink" />
              </div>
              <span className="mt-2 inline-flex rounded-full px-4 py-2 text-[14px] font-semibold text-porcelain" style={{ background: typed.length > 20 ? "var(--ink)" : "var(--line)" }}>
                See how it went
              </span>
            </motion.div>
          )}
          {revealed && (
            <motion.div key="fb" className="grid gap-2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <p className="flex items-center gap-2 rounded-xl bg-ok-tint px-3.5 py-2 text-[16px] font-semibold">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-ok text-[12px] text-white">✓</span>
                Jamie stays sharp until noon
              </p>
              {why && (
                <motion.div className="rounded-2xl bg-cream-2 px-4 py-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {B && <p className="mb-1.5 text-[13px] text-muted">You wrote: &ldquo;{SENTENCE}&rdquo;</p>}
                  <p className="text-[14px] font-semibold">{B ? "Which of these did your explanation say?" : "Key points"}</p>
                  <ul className="mt-1.5 grid gap-1">
                    {POINTS.map((p, i) => (
                      <li key={p} className="flex items-center gap-2 text-[14px]">
                        {B ? (
                          <motion.span className={`grid h-[18px] w-[18px] place-items-center rounded-[5px] border-[1.6px] text-[11px] text-white ${ticks[i] ? "border-ink bg-ink" : "border-ink/40 bg-tray"}`} animate={{ scale: ticks[i] ? [1, 1.25, 1] : 1 }}>
                            {ticks[i] ? "✓" : ""}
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

      {t >= doneAt && (
        <motion.span className="absolute bottom-0 right-0 rounded-full bg-ink px-3 py-1 text-[13px] font-semibold text-porcelain" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
          Done in {doneAt.toFixed(1)} s
        </motion.span>
      )}

      {carrying && <img src={`/food/${carrying}.webp`} alt="" className="illus pointer-events-none absolute z-40 h-14 w-14 object-contain" style={{ left: cur.x - 18, top: cur.y - 18 }} />}
      <Cursor x={cur.x} y={cur.y} down={down} visible={t < (B ? 13 : 5.6)} />
    </div>
  );
}
