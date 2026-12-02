"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import QRCode from "qrcode";
import { useEffect } from "react";
import { Bowl, type BoReact } from "@/components/BoArt";
import { IDEA_SCENES } from "@/components/home/BigIdeas";
import { DaySimulator } from "@/components/module/teach2";
import { ExamBreakfastTask } from "@/components/v5/tasks1";
import { MODULE_URL } from "./content";
import { CountUp, DrawArrow, EASE, Food, GrowBar, Kicker, Principle, Reveal, Title } from "./kit";

export interface SlideProps {
  step: number;
  /** rendered as a small preview (presenter view): no live demos */
  thumb?: boolean;
  /** bumps when someone presses "Reset demo" */
  resetKey?: number;
  onReset?: () => void;
}

const A_COLOR = "var(--night)";
const B_COLOR = "var(--red)";
const pad = "px-[88px] pt-[72px] pb-[96px]";
const IDEA = IDEA_SCENES;

/* ───────────────────────── 1 · Title ───────────────────────── */

function S1Title({ thumb }: SlideProps) {
  const [react, setReact] = useState<BoReact>(thumb ? null : "wave");
  useEffect(() => {
    if (thumb) return;
    const t = setTimeout(() => setReact(null), 1800);
    return () => clearTimeout(t);
  }, [thumb]);
  const ring = [
    { id: "salmon", x: 1060, y: 120, w: 170, d: 0 },
    { id: "broccoli", x: 1380, y: 170, w: 150, d: 0.6 },
    { id: "egg", x: 1440, y: 470, w: 120, d: 1.2 },
    { id: "banana", x: 1010, y: 640, w: 170, d: 1.8 },
    { id: "avocado", x: 1360, y: 690, w: 140, d: 0.9 },
    { id: "oatmeal", x: 930, y: 380, w: 150, d: 2.2 },
  ];
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: IDEA[0].bg }}>
      <div className="grain absolute inset-0 opacity-60" />
      {ring.map((f, i) => (
        <motion.div key={f.id} className="absolute" style={{ left: f.x, top: f.y, width: f.w }} initial={{ opacity: 0, scale: 0.6, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.25 + i * 0.08, type: "spring", stiffness: 160, damping: 14 }}>
          <Food id={f.id} float delay={f.d} className="w-full" />
        </motion.div>
      ))}
      <div
        className="absolute left-[1120px] top-[250px] h-[400px] w-[400px] cursor-pointer"
        onMouseEnter={() => setReact("hop")}
        onMouseLeave={() => setReact(null)}
        onClick={(e) => (e.stopPropagation(), setReact("wave"), setTimeout(() => setReact(null), 1600))}
        data-demo
      >
        <Bowl mood="happy" react={react} />
      </div>
      <div className="absolute left-[96px] top-[140px] w-[860px]">
        <motion.h1 className="font-giant text-[168px] text-ink" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}>
          What&rsquo;s in your bowl?
        </motion.h1>
        <motion.p className="mt-10 max-w-[720px] font-serif text-[34px] leading-[1.25]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.6 }}>
          A 30-minute nutrition module for college students, and an A/B test of self-explanation.
        </motion.p>
        <motion.div className="mt-14 flex items-center gap-4 text-[24px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
          <span className="font-semibold">Ruilin Wu and Lexuan Pan</span>
          <span className="h-6 w-px bg-ink/30" />
          <span className="text-muted">E-Learning Design, Carnegie Mellon</span>
        </motion.div>
      </div>
    </div>
  );
}

/* ───────────────────────── 2 · Problem ───────────────────────── */

const LEARNERS = ["p-alex", "p-maya", "p-riley", "p-lee", "p-sam", "p-jess"];

function S2Problem({ step }: SlideProps) {
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Kicker>The problem</Kicker>
      <h2 className="mt-6 max-w-[1250px] font-display text-[92px] font-semibold leading-[1.0]">
        Students know nutrition facts. They can&rsquo;t use them at a real meal.
      </h2>
      <div className="mt-16 grid grid-cols-[1fr_1.15fr] gap-12">
        <Reveal on={step >= 1} className="rounded-[32px] bg-tray p-8 ring-1 ring-line">
          <div className="flex -space-x-5">
            {LEARNERS.map((p, i) => (
              <motion.img
                key={p}
                src={`/art/${p}.webp`}
                alt=""
                className="illus h-[92px] w-[92px] rounded-full bg-cream-2 object-cover object-top ring-4 ring-tray"
                initial={false}
                animate={step >= 1 ? { y: 0, opacity: 1 } : { y: 16, opacity: 0 }}
                transition={{ delay: 0.1 + i * 0.06, type: "spring", stiffness: 260, damping: 18 }}
              />
            ))}
          </div>
          <p className="mt-6 text-[30px] font-semibold leading-tight">CMU undergraduate and graduate students</p>
          <p className="mt-2 text-[24px] text-muted">No formal nutrition training. For most, college is the first time they decide what, when and how much to eat.</p>
        </Reveal>
        <Reveal on={step >= 2} className="rounded-[32px] bg-night-2 p-8 text-porcelain">
          <p className="text-[26px] font-semibold">Unit: practical nutrition, in five big ideas</p>
          <div className="mt-6 grid gap-2.5">
            {IDEA.map((s, i) => (
              <motion.div
                key={s.n}
                className="flex items-center gap-4 rounded-2xl px-5 py-2.5 ring-1 ring-white/15"
                style={{ background: s.bg, color: s.fg }}
                initial={false}
                animate={step >= 2 ? { x: 0, opacity: 1 } : { x: 30, opacity: 0 }}
                transition={{ delay: 0.15 + i * 0.07, ease: EASE, duration: 0.45 }}
              >
                <span className="font-giant w-[44px] text-[40px]" style={{ color: s.accent }}>
                  {s.n}
                </span>
                <span className="text-[24px] font-semibold">{s.title}</span>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ───────────────────────── 3 · CTA ───────────────────────── */

const CTA = [
  { finding: "Didn't know what “food energy” means", quote: "“What is food energy anyway?”", move: "Big idea 1: energy per gram, and reading a label", idea: 0 },
  { finding: "Changed foods, never portions", quote: "Added vegetables, kept the full plate of rice", move: "Big idea 4: hand portions, “adjust amounts, don't delete roles”", idea: 3 },
  { finding: "Named roles but couldn't justify them", quote: "“I put like proteins into it… those are good, right?”", move: "Version B's prompt: “Which idea does your choice use, and why does it help here?”", idea: -1 },
];

function S3Cta({ step }: SlideProps) {
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Kicker>Cognitive task analysis</Kicker>
      <Title className="mt-3">Novice vs expert think-aloud: both could name protein foods. Only the expert could say why.</Title>
      <div className="mt-12 grid grid-cols-[520px_120px_1fr] items-center gap-y-6 text-[25px]">
        <p className="text-[19px] font-semibold text-muted">What the novice did</p>
        <span />
        <p className="text-[19px] font-semibold text-muted">So we designed</p>
        {CTA.map((r, i) => {
          const on = step >= i + 1;
          const last = r.idea < 0;
          const sc = last ? null : IDEA[r.idea];
          return (
            <div key={i} className="contents">
              <Reveal on={on} x={-24} y={0} className="relative rounded-[26px] rounded-bl-md bg-tray px-6 py-5 ring-1 ring-line">
                <p className="text-[18px] font-semibold text-red-2">{r.finding}</p>
                <p className="mt-1.5 font-serif text-[27px] italic leading-snug">{r.quote}</p>
              </Reveal>
              <div className="flex justify-center">
                <DrawArrow on={on} delay={0.25} w={96} color={last ? "var(--red)" : "var(--ink)"} />
              </div>
              <Reveal on={on} delay={0.45} x={24} y={0} className={`rounded-[26px] px-7 py-6 text-[28px] font-semibold leading-snug ${last ? "bg-red text-white shadow-[0_20px_40px_-20px_rgba(200,64,42,.8)]" : ""}`} style={sc ? { background: sc.bg, color: sc.fg } : undefined}>
                {r.move}
              </Reveal>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────────────────── 4 · Backward design ───────────────────────── */

const CHAIN = [
  { goal: "See the roles in a meal and read energy per gram", items: ["2 Energy per gram", "5 Foods with several roles"], tries: ["Read an energy label", "Pack the buckets"], lessons: "What's in your food" },
  { goal: "Pick foods that keep energy steady", items: ["1 Steadiest snack", "9 Explain why it helps"], tries: ["Jamie's exam breakfast", "Which one lasts?"], lessons: "Follow one spoonful, slow it down" },
  { goal: "Match nutrients to what the body stores and uses", items: ["3 Stored or not", "4 Spreading protein"], tries: ["Alex's protein", "Maya's practice day"], lessons: "Storage, protein, energy use" },
  { goal: "Size portions by hand and compare foods", items: ["7 Protein and fiber per 200 kcal", "8 Fat types"], tries: ["Size three servings", "Riley's lunch"], lessons: "Hands, same calories, fats" },
  { goal: "Plan when to eat around your day", items: ["6 Breakfast before an exam", "10 Water on a practice day"], tries: ["Plan Jamie's whole day", "Help Lee"], lessons: "Timing slides, Jamie's day" },
];
const ROWS = ["Goal", "Test items", "Try-it", "Lessons"] as const;

function S4Backward({ step }: SlideProps) {
  const [pick, setPick] = useState<number | null>(null);
  const lit = pick ?? (step >= 1 ? 4 : null);
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Kicker>Backward design</Kicker>
      <Title className="mt-3 text-[54px]">Goal first, then the test, then practice, then the lessons.</Title>
      <div className="mt-8 grid grid-cols-[150px_repeat(5,1fr)] gap-x-4 gap-y-3" data-demo>
        <span />
        {IDEA.map((s, i) => (
          <motion.button
            key={s.n}
            onClick={() => setPick(pick === i ? null : i)}
            className="rounded-[20px] px-4 py-3 text-left"
            style={{ background: s.bg, color: s.fg }}
            animate={{ y: lit === i ? -6 : 0, opacity: lit === null || lit === i ? 1 : 0.45 }}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
          >
            <span className="font-giant text-[44px]" style={{ color: s.accent }}>
              {s.n}
            </span>
            <span className="ml-2 text-[20px] font-bold tracking-wide">{s.word}</span>
          </motion.button>
        ))}
        {ROWS.map((row, ri) => (
          <div key={row} className="contents">
            <div className="flex items-center text-[20px] font-semibold text-muted">
              <span className="mr-2.5 grid h-7 w-7 place-items-center rounded-full bg-ink text-[14px] text-porcelain">{ri + 1}</span>
              {row}
            </div>
            {CHAIN.map((c, ci) => {
              const on = lit === ci;
              const dim = lit !== null && !on;
              const body = ri === 0 ? c.goal : ri === 1 ? c.items.join("\n") : ri === 2 ? c.tries.join("\n") : c.lessons;
              return (
                <motion.div
                  key={ci}
                  onClick={() => setPick(pick === ci ? null : ci)}
                  className="relative cursor-pointer whitespace-pre-line rounded-[18px] px-4 py-3 text-[18px] leading-snug"
                  animate={{
                    opacity: dim ? 0.32 : 1,
                    backgroundColor: on ? "#fffaf1" : "rgba(255,250,241,0.55)",
                    boxShadow: on ? `0 0 0 3px ${IDEA[ci].accent}` : "0 0 0 1px #e2d3b9",
                  }}
                  transition={{ duration: 0.35, delay: on ? ri * 0.12 : 0 }}
                >
                  {ri === 0 ? <span className="font-semibold">{body}</span> : body}
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
      <Reveal on={step >= 1} className="mt-5 text-[22px]">
        <span className="font-semibold">Every big idea is tested twice</span>
        <span className="text-muted"> — once with a fact, once with a real-life choice. Click any column to follow its chain.</span>
      </Reveal>
    </div>
  );
}

/* ───────────────────────── 5 · Iteration ───────────────────────── */

const ROUNDS = [
  { who: "CTA", sub: "novice + expert think-aloud", heard: "Justifying a choice is the gap", did: "Self-explanation becomes the A/B question", art: "/art/p-sam.webp" },
  { who: "Dietitian 1", sub: "interview", heard: "Don't prescribe meal plans", did: "Teach principles, and visual estimation instead of calorie math", art: "/art/p-jess.webp" },
  { who: "Two learner tests", sub: "think-aloud on the build", heard: "A tester clicked straight to the practice", did: "Teach before practice; lock Try-it until Learn is done", art: "/art/p-riley.webp" },
  { who: "Dietitian 2", sub: "interview", heard: "Energy equations are too much", did: "Three simple parts of energy use; add meal timing", art: "/art/p-lee.webp" },
  { who: "Pilot", sub: "full run", heard: "Hints gave answers away", did: "Hints point where to look, never at the answer", art: "/art/p-alex.webp" },
];

function S5Iteration({ step }: SlideProps) {
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Kicker>Iteration</Kicker>
      <Title className="mt-3">Five rounds of testing, and what each one changed</Title>
      <div className="relative mt-16">
        <div className="absolute left-[40px] right-[40px] top-[44px] h-[4px] rounded bg-ink/10" />
        <motion.div className="absolute left-[40px] top-[44px] h-[4px] rounded bg-red" initial={false} animate={{ width: `calc((100% - 80px) * ${step / 4})` }} transition={{ duration: 0.6, ease: EASE }} />
        <div className="relative grid grid-cols-5 gap-6">
          {ROUNDS.map((r, i) => {
            const on = step >= i;
            const now = step === i;
            return (
              <div key={r.who} className="flex flex-col">
                <motion.div
                  className="relative z-10 grid h-[92px] w-[92px] place-items-center overflow-hidden rounded-full bg-cream-2"
                  initial={false}
                  animate={{ scale: now ? 1.12 : on ? 1 : 0.8, boxShadow: on ? "0 0 0 5px var(--red)" : "0 0 0 3px #e2d3b9", opacity: on ? 1 : 0.5 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                >
                  <img src={r.art} alt="" className="illus h-full w-full object-cover object-top" />
                </motion.div>
                <p className="mt-5 text-[28px] font-semibold leading-tight">{r.who}</p>
                <p className="text-[18px] text-muted">{r.sub}</p>
                <Reveal on={on} delay={0.15} className="mt-5 rounded-[22px] bg-tray p-5 ring-1 ring-line">
                  <p className="font-serif text-[22px] italic leading-snug">&ldquo;{r.heard}&rdquo;</p>
                  <div className="my-3 h-px bg-line" />
                  <p className="text-[21px] font-semibold leading-snug">{r.did}</p>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
      <Reveal on={step >= 4} delay={0.4} className="absolute bottom-[110px] left-[88px] flex gap-3">
        <Principle>Coherence: cut energy equations and BMI</Principle>
        <Principle>Feedback: hint first, answer and why second</Principle>
      </Reveal>
    </div>
  );
}

/* ───────────────────────── 6 · UX + live Jamie ───────────────────────── */

const UX = [
  { choice: "Learn opens before Try-it", why: "A tester clicked straight to the practice", p: "Pre-training, segmenting" },
  { choice: "Food art right beside the words", why: "Dietitian: teach by sight, not calorie math", p: "Multimedia, contiguity" },
  { choice: "A free-drag day, not time slots", why: "Fixed slots gave away when to eat", p: "Active practice" },
  { choice: "Two tries: a hint, then the answer and why", why: "Keep learners thinking before the reveal", p: "Feedback" },
  { choice: "Bo talks and points; voice off until chosen", why: "16 of 32 turned it on; 8 replayed a line", p: "Personalization, embodiment" },
];

export function DemoFrame({ children, onReset, label, thumb, className = "" }: { children: React.ReactNode; onReset?: () => void; label: string; thumb?: boolean; className?: string }) {
  return (
    <div className={`relative flex flex-col rounded-[30px] bg-tray ring-1 ring-line ${className}`} data-demo>
      <div className="flex items-center gap-3 border-b border-line px-6 py-3.5">
        <span className="relative flex h-3 w-3">
          {!thumb && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />}
          <span className="relative inline-flex h-3 w-3 rounded-full bg-red" />
        </span>
        <span className="text-[19px] font-semibold">{label}</span>
        {onReset && (
          <button onClick={(e) => (e.stopPropagation(), onReset())} className="ml-auto rounded-full border border-line px-4 py-1.5 text-[16px] font-semibold text-muted transition hover:border-ink hover:text-ink active:scale-95">
            Reset demo
          </button>
        )}
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  );
}

function ThumbDemo({ img, text }: { img: string; text: string }) {
  return (
    <div className="grid h-full place-items-center p-8 text-center">
      <div>
        <img src={img} alt="" className="illus mx-auto h-[220px] w-auto" />
        <p className="mt-4 text-[26px] font-semibold text-muted">{text}</p>
      </div>
    </div>
  );
}

function S6Ux({ thumb, resetKey, onReset }: SlideProps) {
  return (
    <div className={`relative grid h-full w-full grid-cols-[560px_1fr] gap-12 ${pad}`}>
      <div>
        <Kicker>The module&rsquo;s UX</Kicker>
        <Title className="mt-3 text-[52px]">Every interaction has a reason</Title>
        <ul className="mt-6 grid gap-2.5">
          {UX.map((u, i) => (
            <motion.li key={i} className="group rounded-[20px] bg-tray px-5 py-3 ring-1 ring-line" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08, ease: EASE }} whileHover={{ x: 6 }}>
              <p className="text-[21px] font-semibold leading-tight">{u.choice}</p>
              <p className="mt-1 text-[17px] leading-snug text-muted">
                {u.why}. <span className="font-semibold text-red-2">{u.p}</span>
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
      <DemoFrame label="Live from the module: Jamie's day" onReset={onReset} thumb={thumb} className="mt-2 h-[742px]">
        {thumb ? (
          <ThumbDemo img="/art/jamie-run.webp" text="Live demo: drag a meal onto Jamie's day" />
        ) : (
          <div className="h-full overflow-auto px-7 pb-6 pt-5 [zoom:1.18]">
            <p className="mb-3 text-[15px] text-muted">Drag a snack, meal or big meal onto the day. Tap one to resize or remove it.</p>
            <DaySimulator key={resetKey} />
          </div>
        )}
      </DemoFrame>
    </div>
  );
}

/* ───────────────────────── 7 · Where learners slowed down ───────────────────────── */

const LEARN_MIN = [3.7, 2.1, 2.4, 2.5, 2.6];
const TASKS = [
  { t: "Jamie's exam breakfast", i: 2, a: 97, b: null },
  { t: "Which one lasts?", i: 2, a: 74, b: 86 },
  { t: "Size three servings", i: 4, a: 66, b: 50 },
  { t: "Alex's protein", i: 3, a: 59, b: 31 },
  { t: "Maya's practice day", i: 3, a: 44, b: 17 },
  { t: "Read an energy label", i: 1, a: 40, b: 67 },
  { t: "Riley's lunch", i: 4, a: 38, b: 25 },
  { t: "Help Lee", i: 5, a: 28, b: 22 },
  { t: "Plan Jamie's whole day", i: 5, a: 12, b: 4, hot: true },
  { t: "Pack the buckets", i: 1, a: 3, b: 3, hot: true },
] as const;

function S7Slow({ step }: SlideProps) {
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Kicker>What the logs show (8,379 events, 32 finishers)</Kicker>
      <Title className="mt-3">Where learners slowed down</Title>
      <div className="mt-8 grid grid-cols-[600px_1fr] gap-14">
        <div>
          <p className="text-[22px] font-semibold">Minutes on lesson slides, typical learner</p>
          <div className="mt-5 grid gap-2.5">
            {LEARN_MIN.map((m, i) => (
              <div key={i} className="grid grid-cols-[170px_1fr_90px] items-center gap-3">
                <span className="flex items-center gap-2.5 text-[19px]">
                  <span className="grid h-8 w-8 place-items-center rounded-full text-[16px] font-bold" style={{ background: IDEA[i].bg, color: IDEA[i].fg }}>
                    {i + 1}
                  </span>
                  {IDEA[i].word.charAt(0) + IDEA[i].word.slice(1).toLowerCase()}
                </span>
                <GrowBar value={m} max={4} color={i === 0 ? "var(--red)" : "color-mix(in srgb, var(--ink) 55%, transparent)"} delay={i * 0.08} height={26} />
                <span className={`whitespace-nowrap text-[21px] font-semibold tabular-nums ${i === 0 ? "text-red-2" : ""}`}>{m} min</span>
              </div>
            ))}
          </div>
          <div className="relative mt-7 h-[250px]">
            <AnimatePresence mode="wait" initial={false}>
              {step < 2 ? (
                <motion.div key="speed" className="grid grid-cols-2 gap-4 text-[18px]" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <div className="rounded-[20px] bg-wrong-tint p-4">
                    <p className="font-semibold text-red-2">Slowest slides (median)</p>
                    <p className="mt-1.5 leading-relaxed">Jamie&rsquo;s day simulator 64 s<br />Small amounts, big jobs 62 s<br />Maya&rsquo;s practice day 56 s<br />Four buckets 49 s</p>
                  </div>
                  <div className="rounded-[20px] bg-ok-tint p-4">
                    <p className="font-semibold text-ok">Quickest</p>
                    <p className="mt-1.5 leading-relaxed">Hand measures 14 s<br />Same shelf 15 s<br />Supplements 15 s</p>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="hot" className="grid gap-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <div className="rounded-[20px] bg-night px-5 py-3.5 text-porcelain">
                    <p className="text-[21px] font-semibold">Hot spot 1: Part 1, foods with several roles</p>
                    <p className="mt-1 text-[17px] leading-snug text-porcelain/75">Longest lessons; pantry sort 3% first try; 4 of the 5 who quit left in the lessons.</p>
                  </div>
                  <div className="rounded-[20px] bg-night px-5 py-3.5 text-porcelain">
                    <p className="text-[21px] font-semibold">Hot spot 2: planning a whole day</p>
                    <p className="mt-1 text-[17px] leading-snug text-porcelain/75">12% first try and the most pauses over 2 minutes: the skills our CTA flagged.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <Reveal on={step >= 1}>
          <div className="flex items-baseline justify-between">
            <p className="text-[22px] font-semibold">Try-it tasks: right on the first try</p>
            <p className="flex items-center gap-4 text-[16px] text-muted">
              <span className="flex items-center gap-1.5"><i className="h-3 w-3 rounded-sm bg-ok" /> first try</span>
              <span className="flex items-center gap-1.5"><i className="h-3 w-3 rounded-sm bg-ink/35" /> second try, of misses</span>
            </p>
          </div>
          <div className="mt-4 grid gap-2">
            {TASKS.map((t, i) => {
              const hot = "hot" in t && t.hot;
              return (
                <motion.div key={t.t} className={`grid grid-cols-[260px_1fr_56px] items-center gap-3 rounded-xl px-2 py-1 ${hot && step >= 2 ? "bg-wrong-tint" : ""}`} animate={{ scale: hot && step >= 2 ? 1.02 : 1 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}>
                  <span className={`text-[18.5px] ${hot && step >= 2 ? "font-bold text-red-2" : ""}`}>{t.t}</span>
                  <div className="grid gap-1">
                    <GrowBar value={t.a} color={hot ? "var(--red)" : "var(--ok)"} run={step >= 1} delay={0.1 + i * 0.05} height={15} />
                    {t.b !== null && <GrowBar value={t.b} color="color-mix(in srgb, var(--ink) 35%, transparent)" run={step >= 1} delay={0.3 + i * 0.05} height={6} />}
                  </div>
                  <span className={`text-[19px] font-semibold tabular-nums ${hot ? "text-red-2" : ""}`}>{t.a}%</span>
                </motion.div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ───────────────────────── 8 · A vs B, live ───────────────────────── */

const FLOW_A = ["Answer", "Feedback", "Key points"];
const FLOW_B = ["Answer", "Write one sentence", "Feedback", "Tick the points you made"];

function Flow({ steps, color, extra }: { steps: string[]; color: string; extra: number[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <motion.span
            className={`rounded-full px-3 py-1 text-[15px] font-semibold ${extra.includes(i) ? "text-white" : "bg-ink/[0.07]"}`}
            style={extra.includes(i) ? { background: color } : undefined}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.12 }}
          >
            {s}
          </motion.span>
          {i < steps.length - 1 && <span className="text-[15px] text-muted">→</span>}
        </div>
      ))}
    </div>
  );
}

function S8Ab({ thumb, resetKey, onReset }: SlideProps) {
  const [k, setK] = useState({ A: 0, B: 0 });
  const pane = (c: "A" | "B") => (
    <DemoFrame
      label={c === "A" ? "A · control: answer, then feedback" : "B · self-explain: write, then compare"}
      onReset={() => setK((x) => ({ ...x, [c]: x[c] + 1 }))}
      thumb={thumb}
      className="h-[612px]"
    >
      {thumb ? (
        <ThumbDemo img="/art/jamie-focused.webp" text={`Live: Jamie's exam breakfast, version ${c}`} />
      ) : (
        <div className="h-full overflow-auto px-5 py-4 [zoom:0.7]">
          <ExamBreakfastTask key={`${c}-${k[c]}-${resetKey ?? 0}`} condition={c} onDone={() => {}} />
        </div>
      )}
    </DemoFrame>
  );
  void onReset;
  return (
    <div className="relative h-full w-full px-[64px] pb-[88px] pt-[44px]">
      <div className="flex items-end justify-between">
        <div>
          <Kicker>Treatment vs control</Kicker>
          <Title className="mt-1 text-[56px]">Only this step differs</Title>
        </div>
        <p className="mb-1 max-w-[440px] text-right text-[18px] leading-snug text-muted">Same lessons, same Try-it task, at all five tasks. Self-explanation with comparison to an expert, after Chi.</p>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-8">
        <div className="grid content-start gap-3">
          <Flow steps={FLOW_A} color={A_COLOR} extra={[]} />
          {pane("A")}
        </div>
        <div className="grid content-start gap-3">
          <Flow steps={FLOW_B} color={B_COLOR} extra={[1, 3]} />
          {pane("B")}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── 9 · Why this principle ───────────────────────── */

function S9Why({ step }: SlideProps) {
  const cards = [
    { k: "Our CTA's gap", body: "Novices named good foods but couldn't say why a choice fits the situation.", tone: "bg-tray ring-1 ring-line" },
    { k: "So B practices exactly that", body: "“Which idea does your choice use, and why does it help here?”", tone: "bg-red text-white", serif: true },
    { k: "And we measure it", body: "Item 9: in one sentence, why would peanut butter help Riley's plain white roll last through a 3-hour class?", tone: "bg-night text-porcelain" },
  ];
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Kicker>Why self-explanation, here</Kicker>
      <Title className="mt-3 max-w-[1300px]">Self-explanation targets sense-making, the kind of knowledge our learners were missing.</Title>
      <div className="mt-16 grid grid-cols-[1fr_80px_1fr_80px_1fr] items-stretch">
        {cards.map((c, i) => (
          <div key={i} className="contents">
            <Reveal on={step >= i} className={`flex flex-col rounded-[30px] p-8 ${c.tone}`}>
              <p className="text-[21px] font-semibold opacity-75">{c.k}</p>
              <p className={`mt-4 leading-snug ${c.serif ? "font-serif text-[34px] italic" : "text-[28px] font-semibold"}`}>{c.body}</p>
            </Reveal>
            {i < 2 && (
              <div className="grid place-items-center">
                <DrawArrow on={step >= i + 1} w={70} />
              </div>
            )}
          </div>
        ))}
      </div>
      <Reveal on={step >= 2} delay={0.3} className="mt-12 flex items-center gap-4 text-[26px]">
        <Principle>KLI: match the learning process to the knowledge</Principle>
        <span className="text-muted">Lessons and practice are shared, so any difference comes from writing.</span>
      </Reveal>
    </div>
  );
}

/* ───────────────────────── 10 · Method ───────────────────────── */

const STAGES = [
  { t: "Consent", s: "and two background questions" },
  { t: "Pre-check", s: "10 items" },
  { t: "Module", s: "5 big ideas, about 30 min" },
  { t: "Post-check", s: "10 matched items, new foods" },
  { t: "Survey", s: "6 ratings and a comment" },
];

function Dots({ n, filled, color, delay = 0, run }: { n: number; filled: number; color: string; delay?: number; run: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {Array.from({ length: n }).map((_, i) => (
        <motion.span
          key={i}
          className="h-[26px] w-[26px] rounded-full"
          style={i < filled ? { background: color } : { boxShadow: `inset 0 0 0 2.5px ${color}`, opacity: 0.55 }}
          initial={false}
          animate={run ? { scale: 1, opacity: i < filled ? 1 : 0.55 } : { scale: 0, opacity: 0 }}
          transition={{ delay: run ? delay + i * 0.025 : 0, type: "spring", stiffness: 400, damping: 20 }}
        />
      ))}
    </div>
  );
}

function S10Method({ step }: SlideProps) {
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Kicker>The experiment</Kicker>
      <Title className="mt-3">How we ran it</Title>
      <div className="mt-12 flex items-stretch gap-3">
        {STAGES.map((s, i) => (
          <motion.div
            key={s.t}
            className={`relative flex-1 rounded-[24px] px-6 py-5 ${s.t === "Module" ? "bg-night text-porcelain" : "bg-tray ring-1 ring-line"}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.1, ease: EASE }}
          >
            <p className="text-[28px] font-semibold">{s.t}</p>
            <p className={`mt-1 text-[19px] ${s.t === "Module" ? "text-porcelain/70" : "text-muted"}`}>{s.s}</p>
            {s.t === "Module" && <p className="mt-3 text-[17px] font-semibold text-[#e9b949]">A or B differs here only</p>}
          </motion.div>
        ))}
      </div>
      <div className="mt-12 grid grid-cols-[1fr_1fr_520px] gap-10">
        <Reveal on={step >= 1} className="rounded-[28px] bg-tray p-7 ring-1 ring-line">
          <p className="text-[24px] font-semibold">A · control</p>
          <p className="mt-1 text-[19px] text-muted">16 started, 16 finished</p>
          <div className="mt-5">
            <Dots n={16} filled={16} color={A_COLOR} run={step >= 1} />
          </div>
        </Reveal>
        <Reveal on={step >= 1} delay={0.1} className="rounded-[28px] bg-tray p-7 ring-1 ring-line">
          <p className="text-[24px] font-semibold text-red-2">B · self-explain</p>
          <p className="mt-1 text-[19px] text-muted">21 started, 16 finished (4 left during lessons)</p>
          <div className="mt-5">
            <Dots n={21} filled={16} color={B_COLOR} run={step >= 1} delay={0.2} />
          </div>
        </Reveal>
        <Reveal on={step >= 1} delay={0.25} className="grid content-start gap-4 text-[22px] leading-snug">
          <p>
            <span className="font-semibold">Balanced assignment.</span> Each new learner went to the version with fewer people, so the group depended on arrival time, not on who they were.
          </p>
          <p>
            <span className="font-semibold">Equal at the start:</span> pre-check 72% vs 69%, p = .47.
          </p>
          <p className="text-muted">Measured: gain, factual vs applied items, time, survey.</p>
        </Reveal>
      </div>
    </div>
  );
}

/* ───────────────────────── 11 · Results ───────────────────────── */

const IND = {
  A: [[5, 7], [6, 9], [8, 8], [8, 8], [6, 6], [6, 7], [6, 7], [9, 9], [5, 8], [7, 8], [6, 7], [6, 4], [7, 9], [7, 9], [5, 5], [7, 8]],
  B: [[6, 6], [7, 8], [5, 7], [8, 9], [6, 8], [7, 7], [6, 5], [5, 8], [7, 7], [7, 6], [7, 6], [4, 9], [8, 8], [5, 8], [4, 7], [7, 7]],
};

function Slope({ run }: { run: boolean }) {
  const W = 560,
    H = 420;
  const y = (p: number) => 30 + (1 - (p - 40) / 60) * (H - 80);
  const groups = [
    { k: "A" as const, x0: 70, x1: 230, c: "#24160f", m: [72, 83], g: "+10" },
    { k: "B" as const, x0: 330, x1: 490, c: "#c8402a", m: [69, 81], g: "+12" },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {[40, 60, 80, 100].map((p) => (
        <g key={p}>
          <line x1={40} x2={W - 20} y1={y(p)} y2={y(p)} stroke="#e2d3b9" />
          <text x={34} y={y(p) + 5} textAnchor="end" fontSize="14" fill="#76645a">
            {p}%
          </text>
        </g>
      ))}
      {groups.map((g, gi) => (
        <g key={g.k}>
          <text x={(g.x0 + g.x1) / 2} y={16} textAnchor="middle" fontSize="18" fontWeight="700" fill={g.c}>
            {g.k === "A" ? "A · control" : "B · self-explain"}
          </text>
          {IND[g.k].map(([a, b], i) => (
            <motion.line
              key={i}
              x1={g.x0}
              x2={g.x1}
              y1={y((a / 9) * 100) + (i % 3) - 1}
              initial={false}
              animate={{ y2: run ? y((b / 9) * 100) + (i % 3) - 1 : y((a / 9) * 100), opacity: run ? 0.28 : 0 }}
              transition={{ duration: 0.9, delay: run ? gi * 0.3 + i * 0.02 : 0, ease: EASE }}
              stroke={g.c}
              strokeWidth={1.6}
            />
          ))}
          <motion.line x1={g.x0} x2={g.x1} y1={y(g.m[0])} initial={false} animate={{ y2: run ? y(g.m[1]) : y(g.m[0]), opacity: run ? 1 : 0 }} transition={{ duration: 1, delay: run ? 0.5 + gi * 0.3 : 0, ease: EASE }} stroke={g.c} strokeWidth={6} strokeLinecap="round" />
          <motion.g initial={false} animate={{ opacity: run ? 1 : 0 }} transition={{ delay: run ? 1.2 + gi * 0.3 : 0 }}>
            <text x={g.x0 - 10} y={y(g.m[0]) + 6} textAnchor="end" fontSize="20" fontWeight="700" fill={g.c}>
              {g.m[0]}
            </text>
            <text x={g.x1 + 10} y={y(g.m[1]) + 6} fontSize="20" fontWeight="700" fill={g.c}>
              {g.m[1]}
            </text>
            <text x={(g.x0 + g.x1) / 2} y={y((g.m[0] + g.m[1]) / 2) - 16} textAnchor="middle" fontSize="22" fontWeight="800" fill={g.c}>
              {g.g} pts
            </text>
          </motion.g>
          <text x={g.x0} y={H - 18} textAnchor="middle" fontSize="15" fill="#76645a">
            before
          </text>
          <text x={g.x1} y={H - 18} textAnchor="middle" fontSize="15" fill="#76645a">
            after
          </text>
        </g>
      ))}
    </svg>
  );
}

function PairBars({ label, pre, post, run, delay = 0, note }: { label: string; pre: number; post: number; run: boolean; delay?: number; note?: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <p className="text-[22px] font-semibold">{label}</p>
        <p className="text-[22px] font-semibold tabular-nums">
          <CountUp to={pre} run={run} delay={delay} />% → <CountUp to={post} run={run} delay={delay + 0.3} />%
        </p>
      </div>
      <div className="mt-2 grid gap-1.5">
        <GrowBar value={pre} color="color-mix(in srgb, var(--ink) 28%, transparent)" run={run} delay={delay} height={14} />
        <GrowBar value={post} color="var(--ok)" run={run} delay={delay + 0.3} height={14} />
      </div>
      {note && <p className="mt-1.5 text-[17px] text-muted">{note}</p>}
    </div>
  );
}

function S11Results({ step }: SlideProps) {
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Kicker>Results, 32 finishers</Kicker>
      <Title className="mt-3">The module works. Writing didn&rsquo;t add more.</Title>
      <div className="mt-10 grid grid-cols-[400px_560px_1fr] gap-12">
        <div className="rounded-[30px] bg-night p-8 text-porcelain">
          <p className="text-[22px] text-porcelain/70">Everyone, pre → post</p>
          <p className="font-giant mt-4 whitespace-nowrap text-[100px] leading-none">
            <CountUp to={71} />→<CountUp to={82} delay={0.4} />
          </p>
          <p className="mt-2 text-[22px] text-porcelain/70">percent correct, 9 scored items</p>
          <div className="mt-8 inline-flex rounded-full bg-ok-tint px-4 py-1.5 text-[20px] font-bold text-ok">+11 points, p &lt; .001</div>
          <p className="mt-8 text-[20px] leading-snug text-porcelain/80">Both groups rated it about 4.4 out of 5.</p>
        </div>
        <Reveal on={step >= 1}>
          <Slope run={step >= 1} />
          <div className="mt-1 flex items-center justify-center gap-3">
            <span className="rounded-full border-2 border-ink/20 px-4 py-1.5 text-[22px] font-bold">No real difference: p = .82</span>
          </div>
        </Reveal>
        <Reveal on={step >= 2} className="grid content-start gap-7">
          <PairBars label="Factual items" pre={51} post={80} run={step >= 2} note="Vitamin storage 38 → 88%; calories per gram 50 → 84%" />
          <PairBars label="Applied items" pre={80} post={82} run={step >= 2} delay={0.3} note="Started near the ceiling: little room to show a difference" />
          <div className="rounded-[20px] bg-wrong-tint px-5 py-3.5 text-[19px] leading-snug">
            <span className="font-semibold">Didn&rsquo;t land:</span> foods with several roles, 47 → 50%.
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ───────────────────────── 12 · Why A ≈ B ───────────────────────── */

function Waffle({ run }: { run: boolean }) {
  return (
    <div className="grid max-w-[520px] grid-cols-[repeat(20,1fr)] gap-[4px]">
      {Array.from({ length: 80 }).map((_, i) => (
        <motion.i key={i} className={`block aspect-square rounded-[3px] ${i < 46 ? "bg-red" : "bg-ink/12"}`} initial={false} animate={{ scale: run ? 1 : 0 }} transition={{ delay: run ? i * 0.008 : 0, type: "spring", stiffness: 500, damping: 24 }} />
      ))}
    </div>
  );
}

function S12WhyNull({ step }: SlideProps) {
  const R = [
    {
      head: "B wrote before seeing feedback",
      viz: (on: boolean) => (
        <div>
          <Waffle run={on} />
          <p className="mt-3 text-[19px]">
            <span className="font-bold text-red-2">46 of 80</span> explanations (58%) defended a wrong first answer.
          </p>
        </div>
      ),
      next: "Explain after feedback",
    },
    {
      head: "Applied items had no room",
      viz: (on: boolean) => (
        <div className="grid gap-2.5 text-[19px]">
          <div className="grid grid-cols-[150px_1fr_56px] items-center gap-3">
            <span>Applied, before</span>
            <GrowBar value={80} color="var(--ink)" run={on} height={18} />
            <span className="font-bold">80%</span>
          </div>
          <div className="grid grid-cols-[150px_1fr_56px] items-center gap-3">
            <span>Factual, before</span>
            <GrowBar value={51} color="color-mix(in srgb, var(--ink) 40%, transparent)" run={on} delay={0.1} height={18} />
            <span className="font-bold">51%</span>
          </div>
          <p className="text-muted">Gains came from facts. The skill B targets was already near the ceiling.</p>
        </div>
      ),
      next: "Harder transfer items",
    },
    {
      head: "16 per group only sees big effects",
      viz: (on: boolean) => (
        <div className="grid gap-2 text-[19px]">
          <p>
            Could detect <span className="font-bold">d ≈ 1.0</span>. Typical self-explanation effect: <span className="font-bold">d ≈ 0.5</span>, which needs about 64 per group.
          </p>
          <div className="flex items-center gap-3">
            <GrowBar value={16} max={64} color="var(--red)" run={on} height={12} />
            <span className="whitespace-nowrap text-muted">16 of 64</span>
          </div>
        </div>
      ),
      next: "Recruit about 64 per group",
    },
    {
      head: "B happened to get more undergrads",
      viz: (on: boolean) => (
        <div className="grid gap-2 text-[19px]">
          <div className="flex items-center gap-3">
            <span className="w-8 font-bold">A</span>
            <Dots n={7} filled={7} color={A_COLOR} run={on} />
          </div>
          <div className="flex items-center gap-3">
            <span className="w-8 font-bold text-red-2">B</span>
            <Dots n={11} filled={11} color={B_COLOR} run={on} />
          </div>
          <p className="text-muted">undergraduates among 16 finishers</p>
        </div>
      ),
      next: "Balance groups by education",
    },
  ];
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Kicker>Prepare to be wrong</Kicker>
      <Title className="mt-3">Why A ≈ B, and what we&rsquo;d change</Title>
      <div className="mt-8 grid grid-cols-2 gap-5">
        {R.map((r, i) => (
          <Reveal key={i} on={step >= i} className="flex flex-col rounded-[28px] bg-tray px-7 py-5 ring-1 ring-line">
            <div className="flex items-start gap-4">
              <span className="font-giant text-[56px] text-red">{i + 1}</span>
              <p className="mt-1.5 text-[26px] font-semibold leading-tight">{r.head}</p>
            </div>
            <div className="mt-3 flex-1">{r.viz(step >= i)}</div>
            <p className="mt-3 flex items-center gap-2 text-[20px] font-semibold text-ok">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-ok text-[13px] text-white">→</span>
              Next time: {r.next}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── 13 · Thanks ───────────────────────── */

function S13Thanks({ thumb }: SlideProps) {
  const [svg, setSvg] = useState("");
  const [react, setReact] = useState<BoReact>(null);
  useEffect(() => {
    QRCode.toString(MODULE_URL, { type: "svg", margin: 0, color: { dark: "#24160f", light: "#00000000" }, errorCorrectionLevel: "M" }).then(setSvg);
    if (thumb) return;
    const t = setTimeout(() => setReact("wave"), 500);
    const u = setTimeout(() => setReact(null), 2400);
    return () => (clearTimeout(t), clearTimeout(u));
  }, [thumb]);
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: IDEA[4].bg, color: IDEA[4].fg }}>
      <div className="grain absolute inset-0 opacity-40" />
      <div className="absolute left-[96px] top-[150px]">
        <h2 className="font-giant text-[180px]">Thank you</h2>
        <p className="mt-10 max-w-[700px] font-serif text-[36px] leading-snug text-[#f4e7d3]/85">Try the module on your phone. We&rsquo;re happy to take questions.</p>
        <p className="mt-12 text-[24px] text-[#f4e7d3]/60">Ruilin Wu and Lexuan Pan</p>
      </div>
      <motion.div className="absolute right-[90px] top-[170px] w-[380px] rounded-[36px] bg-porcelain p-8 text-ink" initial={{ opacity: 0, rotate: 4, y: 30 }} animate={{ opacity: 1, rotate: -2, y: 0 }} whileHover={{ rotate: 0, scale: 1.03 }} transition={{ type: "spring", stiffness: 160, damping: 16 }}>
        <div className="aspect-square w-full" dangerouslySetInnerHTML={{ __html: svg }} />
        <p className="mt-5 whitespace-nowrap text-center text-[16.5px] font-semibold">nutrition-module-abtest-v2.vercel.app</p>
      </motion.div>
      <div className="absolute bottom-[60px] right-[520px] h-[230px] w-[230px]" data-demo onMouseEnter={() => setReact("hop")} onMouseLeave={() => setReact(null)}>
        <Bowl mood="wow" react={react} />
      </div>
    </div>
  );
}

export const SLIDE_VIEWS: ((p: SlideProps) => React.ReactNode)[] = [S1Title, S2Problem, S3Cta, S4Backward, S5Iteration, S6Ux, S7Slow, S8Ab, S9Why, S10Method, S11Results, S12WhyNull, S13Thanks];

export function SlideView({ index, ...p }: SlideProps & { index: number }) {
  const V = SLIDE_VIEWS[index];
  return <V {...p} />;
}

export { AnimatePresence };
