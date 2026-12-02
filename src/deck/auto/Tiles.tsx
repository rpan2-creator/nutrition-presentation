"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bowl } from "@/components/BoArt";
import { MACRO } from "@/content/kcs";
import { prog, useSeconds } from "../kit";

/*
  Small, self-playing replays of module screens, one per course principle,
  each paired with the log data that speaks to it (slide 8).
*/

export function Tile({ principle, children, evidence, tone = "light" }: { principle: string; children: React.ReactNode; evidence: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <div className={`flex h-full min-h-0 flex-col overflow-hidden rounded-[24px] ${tone === "dark" ? "bg-night text-porcelain" : "bg-tray ring-1 ring-line"}`}>
      <p className="px-5 pt-3 text-[18px] font-bold leading-tight">{principle}</p>
      <div className="relative min-h-0 flex-1">{children}</div>
      <p className={`border-t px-5 py-2 text-[14px] leading-snug ${tone === "dark" ? "border-white/10 text-porcelain/80" : "border-line bg-cream-2/50"}`}>{evidence}</p>
    </div>
  );
}

/* Pretraining: the key terms come first, then every later idea reuses them */
export function PretrainDemo() {
  const t = useSeconds({ loop: 7, stillAt: 6 });
  const terms = ["Macronutrient", "kcal", "Four buckets"];
  return (
    <div className="flex h-full items-center gap-4 px-5">
      <div className="grid gap-1.5">
        {terms.map((x, i) => (
          <motion.span key={x} className="whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[13px] font-semibold text-porcelain" animate={{ opacity: t > 0.3 + i * 0.4 ? 1 : 0.15, x: t > 0.3 + i * 0.4 ? 0 : -10 }}>
            {x}
          </motion.span>
        ))}
      </div>
      <svg width="40" height="90" className="shrink-0">
        <path d="M4 45 H34 M24 35 L34 45 L24 55" stroke="var(--red)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: prog(t, 1.6, 2.0) }} />
      </svg>
      <div className="flex gap-1">
        {[2, 3, 4, 5].map((n, i) => (
          <motion.span key={n} className="grid h-8 w-8 place-items-center rounded-lg text-[15px] font-bold" animate={{ background: t > 2.2 + i * 0.5 ? "#c8402a" : "#ebdfc8", color: t > 2.2 + i * 0.5 ? "#fff" : "#76645a", scale: t > 2.2 + i * 0.5 && t < 2.6 + i * 0.5 ? 1.15 : 1 }}>
            {n}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

/* Segmenting: short slides, Next unlocks only after the slide's activity */
export function SegmentDemo() {
  const t = useSeconds({ loop: 6, stillAt: 5 });
  const slide = Math.min(4, Math.floor(t / 1.4));
  const k = (t % 1.4) / 1.4;
  const done = k > 0.5;
  return (
    <div className="flex h-full flex-col justify-center gap-4 px-5">
      <div className="flex gap-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <span key={i} className="h-2.5 flex-1 rounded-full" style={{ background: i < slide ? "var(--ink)" : i === slide ? "var(--red)" : "#e2d3b9" }} />
        ))}
      </div>
      <div className="flex items-center gap-3">
        <span className="flex-1 rounded-xl bg-cream-2 px-3 py-2 text-[14px]">
          Slide {slide + 1}: <span className="font-semibold">{done ? "activity done ✓" : "try the activity"}</span>
        </span>
        <motion.span className="rounded-full px-4 py-2 text-[14px] font-semibold" animate={{ background: done ? "#24160f" : "#e2d3b9", color: done ? "#f4ecdd" : "#76645a", scale: done && k < 0.6 ? 1.08 : 1 }}>
          {done ? "Next" : "Next (locked)"}
        </motion.span>
      </div>
    </div>
  );
}

/* Multimedia: open baskets of painted foods; black beans land in three */
const BUCKETS = [
  { k: "carb" as const, foods: ["rice", "banana", "black-beans"] },
  { k: "protein" as const, foods: ["egg", "salmon", "black-beans"] },
  { k: "fat" as const, foods: ["avocado", "walnuts"] },
  { k: "fiber" as const, foods: ["broccoli", "black-beans"] },
];
export function BucketDemo() {
  const t = useSeconds({ loop: 7, stillAt: 6 });
  return (
    <div className="grid h-full grid-cols-4 gap-2 px-4 pb-2.5 pt-1">
      {BUCKETS.map((b, bi) => (
        <div key={b.k} className="flex flex-col items-center justify-end rounded-xl pb-1.5" style={{ background: `color-mix(in srgb, ${MACRO[b.k].color} 14%, transparent)` }}>
          <div className="flex flex-wrap justify-center gap-0.5">
            {b.foods.map((f, fi) => {
              const at = 0.3 + bi * 0.35 + fi * 0.5;
              const on = t > at;
              const bean = f === "black-beans";
              return (
                <motion.img key={f} src={`/food/${f}.webp`} alt={f} className={`illus h-7 w-7 object-contain ${bean && t > 3.4 ? "rounded-full ring-2 ring-red" : ""}`} animate={{ opacity: on ? 1 : 0, y: on ? 0 : -40 }} transition={{ type: "spring", stiffness: 300, damping: 15 }} />
              );
            })}
          </div>
          <span className="mt-1 rounded-full px-1.5 py-0.5 text-[10.5px] font-semibold text-white" style={{ background: MACRO[b.k].color }}>
            {MACRO[b.k].label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* Contiguity: kcal printed right under each food */
export function ContiguityDemo() {
  const t = useSeconds({ loop: 6, stillAt: 5 });
  const p = prog(t, 0.6, 2.2);
  return (
    <div className="flex h-full items-center justify-around px-4">
      {[
        { id: "olive-oil", name: "Olive oil", kcal: 120 },
        { id: "spinach", name: "Spinach", kcal: 14 },
      ].map((f) => (
        <div key={f.id} className="flex flex-col items-center">
          <img src={`/food/${f.id}.webp`} alt="" className="illus h-16 w-16 object-contain" />
          <span className="text-[13px] text-muted">{f.name}, 1 tbsp / 14 g</span>
          <span className="text-[26px] font-bold tabular-nums" style={{ color: f.kcal > 50 ? "var(--red-2)" : "var(--ok)" }}>
            {Math.round(f.kcal * p)} kcal
          </span>
        </div>
      ))}
    </div>
  );
}

/* Worked example, then your turn */
export function WorkedDemo() {
  const t = useSeconds({ loop: 8, stillAt: 7 });
  const lines = [
    ["29 g carbohydrate × 4", "116"],
    ["4 g protein × 4", "16"],
    ["7 g fat × 9", "63"],
  ];
  return (
    <div className="flex h-full items-center gap-4 px-5">
      <img src="/food/granola-bar.webp" alt="" className="illus h-20 w-20 object-contain" />
      <div className="flex-1 text-[15px] tabular-nums">
        {lines.map(([a, b], i) => (
          <motion.div key={a} className="flex justify-between border-b border-dashed border-line py-0.5" animate={{ opacity: t > 0.4 + i * 0.7 ? 1 : 0.1 }}>
            <span>{a}</span>
            <span className="font-semibold">{b}</span>
          </motion.div>
        ))}
        <motion.div className="flex justify-between pt-1 text-[17px] font-bold" animate={{ opacity: t > 2.7 ? 1 : 0.1 }}>
          <span>Granola bar</span>
          <span className="text-red-2">≈ 195 kcal</span>
        </motion.div>
        <motion.p className="mt-1 text-[13px] font-semibold text-ok" animate={{ opacity: t > 3.6 ? 1 : 0 }}>
          Your turn: read a label →
        </motion.p>
      </div>
    </div>
  );
}

/* Practice with two tries and explanatory feedback */
export function FeedbackDemo() {
  const t = useSeconds({ loop: 8, stillAt: 7 });
  const phase = t < 1.2 ? 0 : t < 3.4 ? 1 : t < 4.4 ? 2 : 3;
  return (
    <div className="flex h-full flex-col justify-center gap-2 px-5">
      <div className="flex gap-2">
        {["Doughnut", "Oatmeal + milk"].map((x, i) => {
          const pick = (phase >= 1 && phase < 3 && i === 0) || (phase === 3 && i === 1);
          return (
            <motion.span key={x} className={`flex-1 rounded-xl px-3 py-2 text-center text-[14px] font-semibold ring-1 ${pick ? (i === 0 ? "bg-wrong-tint ring-red" : "bg-ok-tint ring-ok") : "bg-cream-2 ring-transparent"}`} animate={pick && i === 0 && phase === 1 ? { x: [0, -5, 4, -3, 0] } : { x: 0 }} transition={{ duration: 0.4 }}>
              {x}
            </motion.span>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        {phase === 1 || phase === 2 ? (
          <motion.p key="hint" className="rounded-xl bg-wrong-tint px-3 py-1.5 text-[14px]" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <span className="font-semibold">Try 1: not quite.</span> Hint: look at the curve before noon.
          </motion.p>
        ) : phase === 3 ? (
          <motion.p key="why" className="rounded-xl bg-ok-tint px-3 py-1.5 text-[14px]" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
            <span className="font-semibold">Try 2: right.</span> Why: protein in milk slows the oats down.
          </motion.p>
        ) : (
          <motion.p key="q" className="px-1 text-[14px] text-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            Which breakfast lasts until noon?
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* Personalization + embodiment: Bo talks to "you"; voice is opt-in */
export function BoDemo() {
  const t = useSeconds({ loop: 7, stillAt: 5 });
  const voice = t > 1.2;
  const talking = t > 1.6 && t < 4.6;
  return (
    <div className="flex h-full items-center gap-3 px-4">
      <div className="h-[118px] w-[118px] shrink-0">
        <Bowl mood={talking ? "happy" : "neutral"} talking={talking} react={t > 0.2 && t < 1.2 ? "wave" : null} pointing={t > 3 && t < 4.6} />
      </div>
      <div className="grid gap-2">
        <AnimatePresence>
          {t > 1.6 && (
            <motion.p className="rounded-2xl rounded-bl-sm bg-porcelain px-3 py-2 text-[14px] leading-snug text-ink" initial={{ opacity: 0, scale: 0.9, x: -6 }} animate={{ opacity: 1, scale: 1, x: 0 }}>
              Your turn. Try one change and see what happens to Jamie.
            </motion.p>
          )}
        </AnimatePresence>
        <span className="flex items-center gap-2 text-[13px]">
          <motion.span className="relative h-5 w-9 rounded-full" animate={{ background: voice ? "#c8402a" : "rgba(255,255,255,.25)" }}>
            <motion.span className="absolute top-0.5 h-4 w-4 rounded-full bg-white" animate={{ left: voice ? 18 : 2 }} />
          </motion.span>
          Voice {voice ? "on" : "off"}
        </span>
      </div>
    </div>
  );
}
