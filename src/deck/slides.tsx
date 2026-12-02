"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import QRCode from "qrcode";
import { Bowl } from "@/components/BoArt";
import { IDEA_SCENES } from "@/components/home/BigIdeas";
import { MODULE_URL } from "./content";
import { CountUp, EASE, GrowBar, prog, useSeconds, useStill } from "./kit";
import { Ballet } from "./auto/Ballet";
import { AutoJamie } from "./auto/AutoJamie";
import { AutoAB } from "./auto/AutoAB";
import { BoDemo, BucketDemo, ContiguityDemo, FeedbackDemo, PretrainDemo, SegmentDemo, Tile, WorkedDemo } from "./auto/Tiles";

export interface SlideProps {
  step: number;
  thumb?: boolean;
  resetKey?: number;
  onReset?: () => void;
}

const IDEA = IDEA_SCENES;
const A_C = "#24160f";
const B_C = "#c8402a";
const pad = "px-[80px] pt-[60px] pb-[90px]";

function Head({ k, title, size = 58, className = "" }: { k: string; title: React.ReactNode; size?: number; className?: string }) {
  return (
    <div className={className}>
      <p className="text-[21px] font-semibold text-red-2">{k}</p>
      <h2 className="font-display mt-2 font-bold leading-[1.02]" style={{ fontSize: size }}>
        {title}
      </h2>
    </div>
  );
}

/** Appears on its own after `at` seconds (no clicks). */
function At({ at, children, className = "", y = 14, x = 0, style }: { at: number; children: React.ReactNode; className?: string; y?: number; x?: number; style?: React.CSSProperties }) {
  const t = useSeconds({ stillAt: 99 });
  const on = t >= at;
  return (
    <motion.div className={className} style={style} initial={false} animate={on ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y, x }} transition={{ duration: 0.5, ease: EASE }}>
      {children}
    </motion.div>
  );
}

function useOn(at: number) {
  return useSeconds({ stillAt: 99 }) >= at;
}

/* ───────────── 1 · Title: the home page's lunch ballet ───────────── */

function S1() {
  return <Ballet />;
}

/* ───────────── 2 · Problem and target learners ───────────── */

function IdeaStack() {
  const t = useSeconds({ stillAt: 9 });
  return (
    <div className="relative h-[650px] overflow-hidden rounded-[28px]">
      {IDEA.map((s, i) => {
        const k = prog(t, 0.4 + i * 0.55, 1.0 + i * 0.55);
        const y = (1 - k) * 660 + i * 130;
        return (
          <div key={s.n} className="absolute inset-x-0 h-[660px] px-7 pt-5 shadow-[0_-18px_40px_-20px_rgba(46,27,18,.45)]" style={{ transform: `translateY(${y}px)`, background: s.bg, color: s.fg }}>
            <div className="flex items-baseline gap-4">
              <span className="font-giant text-[64px]" style={{ color: s.accent }}>
                {s.n}
              </span>
              <span className="font-giant text-[64px] tracking-[-0.02em]">{s.word}</span>
            </div>
            <p className="-mt-1 text-[21px] font-semibold opacity-80">{s.title}</p>
          </div>
        );
      })}
    </div>
  );
}

function S2() {
  return (
    <div className={`relative grid h-full w-full grid-cols-[1fr_520px] gap-14 ${pad}`}>
      <div>
        <p className="text-[21px] font-semibold text-red-2">The problem</p>
        <h2 className="font-giant mt-4 text-[96px] text-ink">Students know nutrition facts. They can&rsquo;t use them at a real meal.</h2>
        <div className="mt-9 grid grid-cols-2 gap-5">
          <At at={0.8} className="rounded-[22px] bg-tray p-5 ring-1 ring-line">
            <p className="text-[16px] font-semibold text-muted">Good Grubbin&rsquo;, a TV cooking show for students</p>
            <div className="mt-3 flex flex-wrap gap-2 text-[16px] font-semibold">
              <span className="rounded-full bg-ok-tint px-3 py-1 text-ok">Knowledge ↑</span>
              <span className="rounded-full bg-wrong-tint px-3 py-1 text-red-2">Eating behavior ≈</span>
            </div>
            <p className="mt-2 text-[15px] leading-snug">Knowledge rose; eating barely changed.</p>
          </At>
          <At at={2.0} className="rounded-[22px] bg-night p-5 text-porcelain">
            <p className="text-[16px] font-semibold text-porcelain/60">Interactive modules with a decision framework</p>
            <div className="mt-3 flex flex-wrap gap-2 text-[16px] font-semibold">
              <span className="rounded-full bg-[#e9b949] px-3 py-1 text-night">Reasoning about choices ↑</span>
            </div>
            <p className="mt-2 text-[15px] leading-snug">Critical thinking about food choices improved.</p>
          </At>
        </div>
        <At at={3.2} className="mt-6 flex items-center gap-5 rounded-[22px] border-2 border-ink/80 px-6 py-4">
          <div className="flex shrink-0 -space-x-3">
            {["p-maya", "p-alex", "p-riley", "p-lee"].map((p) => (
              <img key={p} src={`/art/${p}.webp`} alt="" className="illus h-14 w-14 rounded-full bg-cream-2 object-cover object-top ring-4 ring-porcelain" />
            ))}
          </div>
          <p className="text-[21px] leading-snug">
            <span className="font-bold">Target learners:</span> college students, 18+, with no formal nutrition training. What they know comes from school, social media and fitness, and it is often incomplete.
          </p>
        </At>
      </div>
      <div>
        <p className="mb-3 text-[20px] font-semibold">Unit: practical everyday nutrition, in five big ideas</p>
        <IdeaStack />
      </div>
    </div>
  );
}

/* ───────────── 3 · Five learning goals ───────────── */

const GOALS = [
  { goal: "identify each food's nutrient roles and estimate energy at 4 / 4 / 9 kcal per gram", items: [["Q2", "fact", "Energy per gram"], ["Q5", "applied", "Foods with several roles"]] },
  { goal: "choose a snack or meal with steady energy and explain why", items: [["Q1", "applied", "Steadiest snack"], ["Q9", "written", "Explain why it helps"]] },
  { goal: "tell which vitamins the body stores and spread protein across the day", items: [["Q3", "fact", "Stored or not"], ["Q4", "applied", "Spreading protein"]] },
  { goal: "compare foods by nutrients per calorie and by fat type", items: [["Q7", "applied", "Protein and fiber per 200 kcal"], ["Q8", "fact", "Fat types"]] },
  { goal: "plan when to eat and drink around a day's schedule", items: [["Q6", "applied", "Breakfast before an exam"], ["Q10", "applied", "Water on a practice day"]] },
];
const KIND_C: Record<string, string> = { fact: "#76645a", applied: "#4f7a2b", written: "#c8402a" };

function S3() {
  const t = useSeconds({ loop: 12.5, stillAt: 12 });
  const hot = t < 1.6 ? -1 : Math.floor((t - 1.6) / 2.1) % 5;
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Learning goals" title="Given a realistic case, the learner can …" />
      <div className="mt-8 grid gap-3">
        {GOALS.map((g, i) => {
          const s = IDEA[i];
          const on = hot === i;
          return (
            <At key={i} at={0.2 + i * 0.18} x={-20} y={0}>
              <motion.div className="grid grid-cols-[250px_1fr_520px] items-center gap-6 rounded-[22px] py-3 pl-4 pr-5" animate={{ backgroundColor: on ? "#fffaf1" : "rgba(255,250,241,0)", boxShadow: on ? `0 0 0 3px ${s.accent}` : "0 0 0 1px #e2d3b9", scale: on ? 1.01 : 1 }} transition={{ duration: 0.35 }}>
                <div className="flex items-center gap-3 rounded-2xl px-4 py-2.5" style={{ background: s.bg, color: s.fg }}>
                  <span className="font-giant text-[40px]" style={{ color: s.accent }}>
                    {s.n}
                  </span>
                  <span className="text-[17px] font-semibold leading-tight">{s.title}</span>
                </div>
                <p className="text-[23px] leading-snug">{g.goal}</p>
                <div className="flex gap-2">
                  {g.items.map(([q, kind, name]) => (
                    <div key={q} className="flex flex-1 items-center gap-2.5 rounded-xl bg-cream-2/70 px-3 py-2">
                      <span className="text-[22px] font-bold">{q}</span>
                      <span className="leading-tight">
                        <span className="block text-[15px]">{name}</span>
                        <span className="text-[13px] font-semibold" style={{ color: KIND_C[kind] }}>
                          {kind}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </At>
          );
        })}
      </div>
      <At at={1.6} className="absolute bottom-[92px] left-[80px] right-[80px] flex flex-wrap items-center gap-x-6 gap-y-1 text-[17px] text-muted">
        <span>
          <span className="font-semibold text-ink">Content:</span> Dietary Guidelines for Americans 2025–2030, Harvard Healthy Eating Plate
        </span>
        <span>
          <span className="font-semibold text-ink">Standards:</span> SHAPE America 1 (use health information) and 5 (make decisions)
        </span>
        <span>
          <span className="font-semibold text-ink">Test:</span> 10 matched pre/post items, 3 fact, 6 applied, 1 written
        </span>
      </At>
    </div>
  );
}

/* ───────────── 4 · What the CTA showed ───────────── */

const STAGES = [
  { t: "Theoretical model", s: "Six reasoning steps and their KCs for “Build a day that fits the goal”" },
  { t: "Google Form pilot", s: "4 testers, novice to expert: repetitive items cut, harder through application" },
  { t: "Novice vs expert think-aloud", s: "Same two profiles, same 14 foods, audio-recorded" },
];
const STEPS = [
  { s: "Turn the goal into criteria", ok: false, q: "“What is food energy anyway?”" },
  { s: "Separate current habits from the target", ok: false, q: "“It says they want … a large portion of rice”" },
  { s: "Know each food's roles", ok: true, q: "“Egg, chicken and tofu, they are proteins”" },
  { s: "Adjust amounts, not just foods", ok: false, q: "Added vegetables, kept the full plate of rice" },
  { s: "Check the whole day", ok: false, q: "Planned meal by meal, never the day" },
  { s: "Justify each choice", ok: false, q: "“I put like proteins into it… those are good, right?”" },
];

function S4() {
  const t = useSeconds({ stillAt: 30 });
  const stage = Math.min(2, Math.floor(t / 0.9));
  const ex = Math.min(6, Math.max(0, Math.floor((t - 2.6) / 0.35)));
  const nv = Math.min(6, Math.max(0, Math.floor((t - 5.0) / 0.9)));
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Cognitive task analysis" title="Both could name protein foods. Only the expert could use them." size={52} />
      <div className="mt-6 flex items-stretch gap-3">
        {STAGES.map((s, i) => (
          <motion.div key={s.t} className="flex flex-1 items-start gap-3 rounded-[18px] px-4 py-3" animate={{ backgroundColor: i <= stage ? (i === 2 ? "#24160f" : "#fffaf1") : "rgba(255,250,241,.3)", color: i === 2 && i <= stage ? "#f4ecdd" : "#24160f", opacity: i <= stage ? 1 : 0.35 }}>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-red text-[15px] font-bold text-white">{i + 1}</span>
            <span>
              <span className="block text-[19px] font-bold">{s.t}</span>
              <span className="block text-[15px] leading-snug opacity-75">{s.s}</span>
            </span>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-[1fr_390px] gap-8">
        <div>
          <div className="grid grid-cols-[110px_repeat(6,1fr)] gap-x-2 gap-y-2">
            <span />
            {STEPS.map((s, i) => (
              <p key={i} className="px-1 text-[15.5px] font-semibold leading-tight">
                <span className="text-red-2">{i + 1}.</span> {s.s}
              </p>
            ))}
            <span className="self-center text-[19px] font-bold">Expert</span>
            {STEPS.map((s, i) => (
              <motion.span key={i} className="grid h-[54px] place-items-center rounded-xl text-[22px] font-bold" animate={{ backgroundColor: i < ex ? "#3f6b34" : "#ebdfc8", color: i < ex ? "#ffffff" : "#ebdfc8" }}>
                ✓
              </motion.span>
            ))}
            <span className="self-center text-[19px] font-bold">Novice</span>
            {STEPS.map((s, i) => (
              <motion.span key={i} className="grid h-[54px] place-items-center rounded-xl text-[22px] font-bold" animate={{ backgroundColor: i < nv ? (s.ok ? "#3f6b34" : "#c8402a") : "#ebdfc8", color: i < nv ? "#ffffff" : "#ebdfc8" }}>
                {s.ok ? "✓" : "✗"}
              </motion.span>
            ))}
            <span />
            {STEPS.map((s, i) => (
              <div key={i}>
                <AnimatePresence>
                  {i < nv && (
                    <motion.p className={`rounded-xl px-2.5 py-2 text-[14px] leading-snug ${s.ok ? "bg-ok-tint" : "bg-wrong-tint"}`} initial={{ opacity: 0, y: -8, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 320, damping: 20 }}>
                      {s.q}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
          <At at={10.2} className="mt-4 text-[19px] leading-snug">
            <span className="font-semibold">Expert:</span> &ldquo;I usually start with total energy intake and protein,&rdquo; then amounts, then the whole day. &ldquo;I always consider the person&rsquo;s goal and the amount of food.&rdquo;
          </At>
        </div>
        <div className="grid content-start gap-3">
          <p className="text-[19px] font-bold">Misconceptions we saw</p>
          {[
            { h: "Current habits read as the goal", b: "She kept Taylor's large rice portions because the profile mentioned them." },
            { h: "“Healthy” replaced the goal", b: "Bread chosen because it's “kind of healthy”, not because it fits muscle gain." },
            { h: "Surprise: nobody cut carbs", b: "We expected it. “Who doesn't love carbo?” The real issue was amount, not whether." },
          ].map((m, i) => (
            <At key={m.h} at={6.5 + i * 0.9} x={20} y={0} className={`rounded-[18px] px-4 py-3 ${i === 2 ? "bg-[#f1d98f]" : "bg-tray ring-1 ring-line"}`}>
              <p className="text-[17px] font-bold">{m.h}</p>
              <p className="mt-0.5 text-[15px] leading-snug">{m.b}</p>
            </At>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────── 5 · Because our CTA showed …, we designed … ───────────── */

const HANDS = [
  { img: "hand-fist", n: "Fist", a: "≈ 1 cup rice or pasta", food: "rice" },
  { img: "hand-palm", n: "Palm", a: "≈ 3 oz fish or tofu", food: "salmon" },
  { img: "hand-cupped", n: "Cupped palm", a: "≈ ½ cup beans or fruit", food: "black-beans" },
  { img: "hand-thumb", n: "Thumb", a: "≈ 1 tbsp oil or nut butter", food: "peanut-butter" },
];
function HandsDemo() {
  const t = useSeconds({ loop: 8, stillAt: 1 });
  const h = HANDS[Math.floor(t / 2) % 4];
  return (
    <div className="flex h-full items-center gap-4 px-5">
      <AnimatePresence mode="wait">
        <motion.div key={h.img} className="flex items-center gap-3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <img src={`/food/${h.img}.webp`} alt="" className="illus h-20 w-20 object-contain" />
          <span className="text-[26px] font-bold text-muted">=</span>
          <img src={`/food/${h.food}.webp`} alt="" className="illus h-16 w-16 object-contain" />
          <span>
            <span className="block text-[19px] font-bold">{h.n}</span>
            <span className="block text-[15px] text-muted">{h.a}</span>
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
function PromptDemo() {
  const t = useSeconds({ loop: 7, stillAt: 6 });
  const s = "Peanut butter adds fat and protein, so the roll digests slower and lasts through class.";
  const typed = s.slice(0, Math.floor(s.length * prog(t, 0.8, 4.5)));
  return (
    <div className="flex h-full flex-col justify-center gap-2 px-5">
      <p className="text-[16px] font-semibold text-white">Which idea does your choice use, and why does it help here?</p>
      <div className="min-h-[52px] rounded-xl bg-white/95 px-3 py-2 text-[15px] leading-snug text-ink">
        {typed}
        <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[2px] animate-pulse bg-ink" />
      </div>
    </div>
  );
}

function S5() {
  const rows = [
    { f: "Didn't know what “food energy” means", q: "“What is food energy anyway?”", move: "Big idea 1: energy per gram, with a worked example, then “your turn: read a label”", demo: <WorkedDemo />, tone: IDEA[0] },
    { f: "Changed foods, never amounts", q: "Added vegetables, kept the full plate of rice", move: "Big idea 4: hand portions. Adjust amounts, don't delete roles", demo: <HandsDemo />, tone: IDEA[3] },
    { f: "Named roles but couldn't justify them", q: "“I put like proteins into it… those are good, right?”", move: "Version B: write why, then compare with the expert", demo: <PromptDemo />, tone: null },
  ];
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="CTA → design" title="Because our CTA showed …, we designed …" />
      <div className="mt-9 grid gap-5">
        {rows.map((r, i) => (
          <At key={i} at={0.3 + i * 1.1} x={-24} y={0}>
            <div className="grid h-[190px] grid-cols-[460px_56px_1fr_430px] items-stretch gap-4">
              <div className="flex flex-col justify-center rounded-[22px] rounded-bl-md bg-tray px-6 ring-1 ring-line">
                <p className="text-[17px] font-semibold text-red-2">{r.f}</p>
                <p className="mt-1.5 text-[24px] font-medium leading-snug">{r.q}</p>
              </div>
              <div className="grid place-items-center">
                <svg width="56" height="30" viewBox="0 0 56 30">
                  <path d="M2 15 H46 M36 5 L48 15 L36 25" stroke={r.tone ? "#24160f" : "#c8402a"} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex items-center rounded-[22px] px-6 text-[25px] font-semibold leading-snug" style={r.tone ? { background: r.tone.bg, color: r.tone.fg } : { background: "#c8402a", color: "#fff" }}>
                {r.move}
              </div>
              <div className={`overflow-hidden rounded-[22px] ${r.tone ? "bg-tray ring-1 ring-line" : "bg-red-2"}`}>{r.demo}</div>
            </div>
          </At>
        ))}
      </div>
    </div>
  );
}

/* ───────────── 6 · Built backward ───────────── */

const CHAIN = [
  { items: ["Q2 Energy per gram", "Q5 Foods with several roles"], tries: ["Read an energy label", "Pack the buckets"], lessons: "Four buckets, energy per gram, the granola bar" },
  { items: ["Q1 Steadiest snack", "Q9 Explain why it helps"], tries: ["Jamie's exam breakfast", "Which one lasts?"], lessons: "Follow one spoonful, then slow it down" },
  { items: ["Q3 Stored or not", "Q4 Spreading protein"], tries: ["Alex's protein", "Maya's practice day"], lessons: "Stored vs daily nutrients, three parts of energy use" },
  { items: ["Q7 Protein and fiber per 200 kcal", "Q8 Fat types"], tries: ["Size three servings", "Riley's lunch"], lessons: "Hand portions, same calories, fat types" },
  { items: ["Q6 Breakfast before an exam", "Q10 Water on a practice day"], tries: ["Plan Jamie's whole day", "Help Lee"], lessons: "Timing around class and practice, Jamie's day" },
];
const BUILD = ["Goal", "Test items", "Try-it practice", "Lessons"];

function S6() {
  const t = useSeconds({ loop: 13, stillAt: 12 });
  const col = t < 1 ? -1 : Math.floor((t - 1) / 2.4) % 5;
  const local = t < 1 ? 0 : ((t - 1) % 2.4) / 2.4;
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Backward design" title="Goal first, then the test, then practice, then the lessons" size={52} />
      <div className="mt-8 grid grid-cols-[190px_repeat(5,1fr)] gap-x-3 gap-y-2.5">
        <span />
        {IDEA.map((s, i) => (
          <motion.div key={s.n} className="flex items-center gap-2 rounded-[18px] px-3 py-2.5" style={{ background: s.bg, color: s.fg }} animate={{ y: col === i ? -6 : 0, opacity: col === -1 || col === i ? 1 : 0.5 }}>
            <span className="font-giant text-[38px]" style={{ color: s.accent }}>
              {s.n}
            </span>
            <span className="text-[16px] font-bold leading-tight">{s.title}</span>
          </motion.div>
        ))}
        {BUILD.map((row, ri) => (
          <div key={row} className="contents">
            <div className="flex items-center gap-2.5 text-[19px] font-semibold">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-[14px] text-porcelain">{ri + 1}</span>
              {row}
            </div>
            {CHAIN.map((c, ci) => {
              const on = col === ci && local > ri * 0.16;
              const body = ri === 0 ? GOALS[ci].goal : ri === 1 ? c.items.join("\n") : ri === 2 ? c.tries.join("\n") : c.lessons;
              return (
                <motion.div key={ci} className="relative whitespace-pre-line rounded-[16px] px-3.5 py-3 text-[16.5px] leading-snug" animate={{ opacity: col === -1 || col === ci ? 1 : 0.3, backgroundColor: on ? "#fffaf1" : "rgba(255,250,241,.5)", boxShadow: on ? `0 0 0 3px ${IDEA[ci].accent}` : "0 0 0 1px #e2d3b9" }} transition={{ duration: 0.3 }}>
                  {ri === 0 ? <span className="font-semibold">{body}</span> : body}
                  {ri < 3 && on && <motion.span className="absolute -bottom-[14px] left-1/2 z-10 h-[16px] w-[3px] -translate-x-1/2 rounded-full" style={{ background: IDEA[ci].accent }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} />}
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
      <At at={1.2} className="absolute bottom-[92px] left-[80px] right-[80px] flex items-center gap-4 text-[21px]">
        <span className="shrink-0 rounded-full bg-ink px-4 py-1.5 font-semibold text-porcelain">Every big idea is tested twice</span>
        <span className="text-muted">Lessons were written last, so every slide answers to a goal and a test item.</span>
      </At>
    </div>
  );
}

/* ───────────── 7 · Five rounds of iteration ───────────── */

const ROUNDS = [
  { who: "Google Form pilot", sub: "4 testers, novice to expert", heard: "Some questions feel repetitive; the expert found it easy", did: "Cut repeats; made items harder through application, not obscure facts" },
  { who: "Dietitian 1", sub: "Jessica Rea, CMU nutrition", heard: "A real plan depends on health, allergies, access, medication", did: "No prescribed fat-loss or muscle-gain plans: small everyday decisions and principles" },
  { who: "Two learner tests", sub: "think-aloud on the site", heard: "A tester clicked through without reading; feedback missed their choice", did: "Concept before practice, each step locked, feedback answers the learner's own choice" },
  { who: "Dietitian 2", sub: "Barbara, nutrition expert", heard: "Equations and BMI won't help students; eat about every 4 hours", did: "Three parts of energy use, meal timing added, plain definitions with food examples, sources" },
  { who: "Study pilot", sub: "full run before launch", heard: "Hints gave answers away; “I'm not sure” and topic labels invited guessing", did: "Hints point where to look; “not sure” and labels removed; 2 items per big idea" },
];
const BEFORE = ["What's in your food", "What your body uses: BMR, TDEE, BMI", "Portions by hand", "Adjust a plate"];

function S7() {
  const t = useSeconds({ stillAt: 30 });
  const at = (i: number) => 0.4 + i * 1.5;
  const pos = Math.min(4, Math.max(0, (t - 0.4) / 1.5));
  const morph = prog(t, 8.4, 9.4);
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Iteration" title="Five rounds of testing, and what each one changed" size={52} />
      <div className="relative mt-8">
        <div className="absolute left-[24px] right-[24px] top-[22px] h-[4px] rounded bg-ink/10" />
        <div className="absolute left-[24px] top-[22px] h-[4px] rounded bg-red" style={{ width: `calc((100% - 48px) * ${pos / 4} * 0.8)` }} />
        <div className="relative grid grid-cols-5 gap-4">
          {ROUNDS.map((r, i) => {
            const on = t >= at(i);
            return (
              <div key={r.who}>
                <motion.span className="grid h-[48px] w-[48px] place-items-center rounded-full text-[20px] font-bold" animate={{ backgroundColor: on ? "#c8402a" : "#ebdfc8", color: on ? "#ffffff" : "#76645a", scale: on && t < at(i) + 0.5 ? 1.2 : 1 }}>
                  {i + 1}
                </motion.span>
                <p className="mt-3 text-[23px] font-bold leading-tight">{r.who}</p>
                <p className="text-[15px] text-muted">{r.sub}</p>
                <At at={at(i) + 0.2} className="mt-3 rounded-[18px] bg-tray px-4 py-4 ring-1 ring-line">
                  <p className="text-[13px] font-semibold text-muted">What we heard</p>
                  <p className="text-[17.5px] leading-snug">{r.heard}</p>
                  <div className="my-2 h-px bg-line" />
                  <p className="text-[13px] font-semibold text-red-2">What changed</p>
                  <p className="text-[18.5px] font-semibold leading-snug">{r.did}</p>
                </At>
              </div>
            );
          })}
        </div>
      </div>
      <At at={7.8} className="mt-10 flex items-center gap-5 rounded-[22px] bg-night px-6 py-4 text-porcelain">
        <div className="w-[150px] shrink-0 text-[16px] font-semibold leading-tight text-porcelain/70">{morph < 0.5 ? "The module, Milestone 4" : "The module, final"}</div>
        <div className="relative h-[46px] flex-1">
          <div className="absolute inset-0 flex gap-2" style={{ opacity: 1 - morph }}>
            {BEFORE.map((b, i) => (
              <span key={b} className={`flex flex-1 items-center justify-center rounded-xl px-2 text-center text-[15px] ${i === 1 ? "bg-red/40 line-through decoration-2" : "bg-white/10"}`}>
                {b}
              </span>
            ))}
          </div>
          <div className="absolute inset-0 flex gap-2" style={{ opacity: morph }}>
            {IDEA.map((s) => (
              <span key={s.n} className="flex flex-1 items-center justify-center whitespace-nowrap rounded-xl text-[14px] font-semibold ring-1 ring-white/25" style={{ background: s.bg, color: s.fg }}>
                {s.n} {s.title}
              </span>
            ))}
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-white/10 px-3 py-1.5 text-[14px]">Coherence: equations and BMI cut</span>
      </At>
    </div>
  );
}

/* ───────────── 8 · Why the module looks this way (demo 1) ───────────── */

function S8() {
  return (
    <div className="relative grid h-full w-full grid-cols-[760px_1fr] gap-8 px-[80px] pb-[90px] pt-[52px]">
      <div>
        <Head k="Principles, on the real screens" title="Why the module looks this way" size={50} />
        <div className="mt-5 overflow-hidden rounded-[26px] bg-tray px-5 pb-3 pt-4 ring-1 ring-line">
          <div className="mb-2 flex items-center gap-2 text-[16px] font-semibold">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute h-full w-full animate-ping rounded-full bg-red opacity-60" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-red" />
            </span>
            Big idea 5, Jamie&rsquo;s day: practice by doing, feedback at once
          </div>
          <div style={{ zoom: 0.83 }}>
            <AutoJamie />
          </div>
        </div>
      </div>
      <div className="grid h-[752px] grid-cols-2 grid-rows-3 gap-3 pt-1">
        <Tile principle="Pretraining: key terms first" evidence={<>Calories per gram: <b>50% → 84%</b> on the test</>}>
          <PretrainDemo />
        </Tile>
        <Tile principle="Segmenting: short slides, Next unlocks" evidence={<><b>160 of 160</b> visits finished Learn first; longer reading → better first try (<b>48% vs 43%</b>)</>}>
          <SegmentDemo />
        </Tile>
        <Tile principle="Multimedia: open baskets of foods" evidence={<>Sorted the fats well → fat item <b>82% vs 40%</b> right (p = .003)</>}>
          <BucketDemo />
        </Tile>
        <Tile principle="Contiguity: kcal under each food" evidence={<>In-slide food comparisons: <b>81–84%</b> right on the first try</>}>
          <ContiguityDemo />
        </Tile>
        <Tile principle="Practice + explanatory feedback" evidence={<>First-try accuracy predicts the post-check (<b>ρ = .41</b>), beyond the pre-check</>}>
          <FeedbackDemo />
        </Tile>
        <Tile principle="Personalization + embodiment: Bo" tone="dark" evidence={<><b>16 of 32</b> turned Bo&rsquo;s voice on; 8 replayed a line</>}>
          <BoDemo />
        </Tile>
      </div>
    </div>
  );
}

/* ───────────── 9 · Treatment vs control (demo 2) ───────────── */

function S9() {
  return (
    <div className="relative h-full w-full px-[64px] pb-[80px] pt-[44px]">
      <div className="grid grid-cols-[1fr_1fr_1.15fr] items-start gap-5">
        <div>
          <p className="text-[21px] font-semibold text-red-2">The A/B test</p>
          <h2 className="font-display mt-1 text-[46px] font-bold leading-[1.0]">Only one step differs</h2>
        </div>
        <At at={0.3} className="rounded-[18px] bg-tray px-4 py-3 ring-1 ring-line">
          <p className="text-[13px] font-semibold text-muted">Research question</p>
          <p className="text-[16px] leading-snug">Does writing a one-sentence explanation, then comparing it with the expert&rsquo;s, help more than reading the same expert explanation?</p>
        </At>
        <At at={0.6} className="rounded-[18px] bg-tray px-4 py-3 ring-1 ring-line">
          <p className="text-[13px] font-semibold text-muted">Held constant, and the one change</p>
          <p className="text-[16px] leading-snug">
            Same lessons, tasks, feedback and expert explanation. <span className="font-semibold text-red-2">B adds: write one sentence before feedback, then tick the key points it made</span>, at all 5 Try-it tasks.
          </p>
        </At>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-8">
        {(["A", "B"] as const).map((v) => (
          <div key={v} className="rounded-[26px] bg-tray px-5 pb-4 pt-3 ring-1 ring-line" style={{ boxShadow: v === "B" ? "0 0 0 3px #c8402a" : undefined }}>
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-full px-3 py-1 text-[15px] font-bold text-white" style={{ background: v === "A" ? A_C : B_C }}>
                {v === "A" ? "A · control" : "B · self-explain"}
              </span>
              <span className="text-[15px] text-muted">{v === "A" ? "answer → feedback → key points" : "answer → write → feedback → tick key points"}</span>
            </div>
            <div style={{ zoom: 0.86 }}>
              <AutoAB version={v} />
            </div>
          </div>
        ))}
      </div>
      <p className="absolute bottom-[84px] left-[64px] text-[15px] text-muted">Hypothesis: B gains more, most on the written and transfer items. Self-explanation compared with an expert, after Chi (1989, 1994).</p>
    </div>
  );
}

/* ───────────── 10 · Why this principle, aligned ───────────── */

function S10() {
  const t = useSeconds({ stillAt: 20 });
  const cards = [
    { k: "Goal 2", b: "Choose a snack or meal with steady energy, and explain why", tone: { background: IDEA[1].bg, color: IDEA[1].fg } },
    { k: "CTA gap", b: "“I put like proteins into it… those are good, right?” She could choose, not say why.", tone: { background: "#fffaf1", boxShadow: "0 0 0 1px #e2d3b9" } },
    { k: "B's prompt", b: "“Which idea does your choice use, and why does it help here?”", tone: { background: "#c8402a", color: "#ffffff" } },
    { k: "Test item 9", b: "Riley eats a plain white roll before a 3-hour class. In one sentence, why could peanut butter help?", tone: { background: "#24160f", color: "#f4ecdd" } },
  ];
  const lit = Math.min(4, Math.floor((t - 0.3) / 0.9) + 1);
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Alignment" title="Goal, gap, treatment and measure line up" />
      <div className="relative mt-12 grid grid-cols-4 gap-8">
        <div className="absolute left-[10%] right-[10%] top-1/2 h-[4px] -translate-y-1/2 rounded bg-ink/10" />
        <div className="absolute left-[10%] top-1/2 h-[4px] -translate-y-1/2 rounded bg-red" style={{ width: `${Math.max(0, Math.min(1, (t - 0.3) / 3.2)) * 80}%` }} />
        {cards.map((c, i) => (
          <motion.div key={c.k} className="relative z-10 flex h-[300px] flex-col rounded-[26px] p-6" style={c.tone} initial={false} animate={{ opacity: i < lit ? 1 : 0.15, y: i < lit ? 0 : 16 }} transition={{ ease: EASE, duration: 0.5 }}>
            <p className="text-[18px] font-semibold opacity-75">{c.k}</p>
            <p className="mt-3 text-[25px] font-semibold leading-snug">{c.b}</p>
          </motion.div>
        ))}
      </div>
      <At at={4} className="mt-10 grid grid-cols-2 gap-6">
        <div className="rounded-[22px] bg-tray px-6 py-4 ring-1 ring-line">
          <p className="text-[16px] font-semibold text-muted">KLI: facts</p>
          <p className="mt-1 text-[21px] leading-snug">Energy per gram, which vitamins are stored. Learned through practice and feedback, which both versions get.</p>
        </div>
        <div className="rounded-[22px] bg-red-2 px-6 py-4 text-white">
          <p className="text-[16px] font-semibold text-white/75">KLI: principles</p>
          <p className="mt-1 text-[21px] leading-snug">Why a meal lasts, why spread protein. Learned through sense-making, which is what B adds.</p>
        </div>
      </At>
    </div>
  );
}

/* ───────────── 11 · Who took part, and how we ran it ───────────── */

function Dots({ n, filled, color, at = 0, size = 22 }: { n: number; filled: number; color: string; at?: number; size?: number }) {
  const on = useOn(at);
  return (
    <div className="flex flex-wrap gap-1.5">
      {Array.from({ length: n }).map((_, i) => (
        <motion.span key={i} className="rounded-full" style={{ width: size, height: size, ...(i < filled ? { background: color } : { boxShadow: `inset 0 0 0 2.5px ${color}` }) }} initial={false} animate={on ? { scale: 1, opacity: i < filled ? 1 : 0.5 } : { scale: 0, opacity: 0 }} transition={{ delay: on ? i * 0.025 : 0, type: "spring", stiffness: 400, damping: 20 }} />
      ))}
    </div>
  );
}
function Stack({ parts, at }: { parts: { n: number; c: string; l: string }[]; at: number }) {
  const on = useOn(at);
  return (
    <div>
      <div className="flex h-[30px] gap-[3px] overflow-hidden rounded-lg">
        {parts.map((p, i) => (
          <motion.span key={p.l} className="grid place-items-center overflow-hidden text-[14px] font-bold text-white" style={{ background: p.c }} initial={false} animate={{ flexGrow: on ? p.n : 0.001 }} transition={{ delay: i * 0.1, duration: 0.7, ease: EASE }}>
            {p.n > 1 ? p.n : ""}
          </motion.span>
        ))}
      </div>
      <div className="mt-1.5 flex flex-wrap gap-x-4 text-[14px] text-muted">
        {parts.map((p) => (
          <span key={p.l} className="flex items-center gap-1.5">
            <i className="h-2.5 w-2.5 rounded-sm" style={{ background: p.c }} />
            {p.l} ({p.n})
          </span>
        ))}
      </div>
    </div>
  );
}
const FLOW = ["Consent", "Pre-check, 10 items", "Module, version A or B", "Post-check, 10 matched items", "Survey, 6 ratings"];

function S11() {
  const t = useSeconds({ loop: 6, stillAt: 5 });
  const dot = Math.round((t / 6) * (FLOW.length - 1));
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Participants and procedure" title="Who took part, and how we ran it" />
      <div className="mt-8 grid grid-cols-[1fr_1fr] gap-12">
        <div className="grid content-start gap-4">
          <div className="grid grid-cols-[150px_1fr_1fr] gap-x-5 border-b border-line pb-2 text-[16px] font-semibold text-muted">
            <span />
            <span>Target learners</span>
            <span>Our 32 finishers</span>
          </div>
          <At at={0.3} className="grid grid-cols-[150px_1fr_1fr] items-start gap-x-5">
            <span className="text-[19px] font-bold">Who</span>
            <span className="text-[19px]">College students, 18+</span>
            <Stack at={0.5} parts={[{ n: 18, c: "#8f1d3a", l: "Undergrad" }, { n: 13, c: "#3b1f14", l: "Graduate" }, { n: 1, c: "#a58a7c", l: "Other" }]} />
          </At>
          <At at={1.0} className="grid grid-cols-[150px_1fr_1fr] items-start gap-x-5">
            <span className="text-[19px] font-bold">Nutrition training</span>
            <span className="text-[19px]">None formal</span>
            <Stack at={1.2} parts={[{ n: 28, c: "#4f7a2b", l: "None or informal" }, { n: 4, c: "#b86e00", l: "A course" }]} />
          </At>
          <At at={1.6} className="text-[17px] leading-snug text-muted">
            24 learned from social media, fitness or reading. A close match, a little older. Recruited through CMU, a research group and personal networks.
          </At>
          <At at={2.1} className="grid gap-3 rounded-[22px] bg-tray p-5 ring-1 ring-line">
            <div className="flex items-center gap-4">
              <span className="w-[130px] shrink-0 text-[18px] font-bold">A · control</span>
              <Dots n={16} filled={16} color={A_C} at={2.2} />
            </div>
            <div className="flex items-center gap-4">
              <span className="w-[130px] shrink-0 text-[18px] font-bold text-red-2">B · self-explain</span>
              <Dots n={21} filled={16} color={B_C} at={2.4} />
            </div>
            <p className="text-[16px] leading-snug text-muted">38 started, 32 finished, 16 per version; 5 more started B but left. Groups started equal: pre-check 72% vs 69%, p = .47.</p>
          </At>
        </div>
        <div className="grid content-start gap-6">
          <div className="rounded-[22px] bg-night px-6 pb-6 pt-5 text-porcelain">
            <p className="text-[16px] font-semibold text-porcelain/60">Every learner, about 45 minutes, online</p>
            <div className="mt-5 grid gap-3">
              {FLOW.map((f, i) => (
                <div key={f} className="flex items-center gap-4">
                  <motion.span className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-[16px] font-bold" animate={{ backgroundColor: dot === i ? "#e9b949" : "rgba(255,255,255,0.1)", color: dot === i ? "#24160f" : "#f4ecdd", scale: dot === i ? 1.12 : 1 }}>
                    {i + 1}
                  </motion.span>
                  <span className={`text-[21px] ${i === 2 ? "font-bold text-[#e9b949]" : ""}`}>{f}</span>
                </div>
              ))}
            </div>
          </div>
          <At at={1.4} className="rounded-[22px] bg-tray px-6 py-4 ring-1 ring-line">
            <p className="text-[16px] font-semibold text-muted">Assignment</p>
            <p className="mt-1 text-[19px] leading-snug">Each new learner went to the version with fewer people (finished plus active), so the group depended on arrival time, not on who they were.</p>
            <p className="mt-3 text-[16px] font-semibold text-muted">Measures</p>
            <p className="mt-1 text-[19px] leading-snug">Pre/post gain, factual vs applied items, every click and minute logged, a 6-item survey</p>
          </At>
        </div>
      </div>
    </div>
  );
}

/* ───────────── 12 · What we found ───────────── */

const IND = {
  A: [[5, 7], [6, 9], [8, 8], [8, 8], [6, 6], [6, 7], [6, 7], [9, 9], [5, 8], [7, 8], [6, 7], [6, 4], [7, 9], [7, 9], [5, 5], [7, 8]],
  B: [[6, 6], [7, 8], [5, 7], [8, 9], [6, 8], [7, 7], [6, 5], [5, 8], [7, 7], [7, 6], [7, 6], [4, 9], [8, 8], [5, 8], [4, 7], [7, 7]],
};
function Slope({ at }: { at: number }) {
  const run = useOn(at);
  const W = 520;
  const H = 400;
  const y = (p: number) => 34 + (1 - (p - 40) / 60) * (H - 84);
  const groups = [
    { k: "A" as const, x0: 70, x1: 210, c: A_C, m: [72, 83], g: "+10" },
    { k: "B" as const, x0: 320, x1: 460, c: B_C, m: [69, 81], g: "+12" },
  ];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {[40, 60, 80, 100].map((p) => (
        <g key={p}>
          <line x1={40} x2={W - 10} y1={y(p)} y2={y(p)} stroke="#e2d3b9" />
          <text x={34} y={y(p) + 5} textAnchor="end" fontSize="14" fill="#76645a">
            {p}%
          </text>
        </g>
      ))}
      {groups.map((g, gi) => (
        <g key={g.k}>
          <text x={(g.x0 + g.x1) / 2} y={18} textAnchor="middle" fontSize="18" fontWeight="700" fill={g.c}>
            {g.k === "A" ? "A · control" : "B · self-explain"}
          </text>
          {IND[g.k].map(([a, b], i) => (
            <motion.line key={i} x1={g.x0} x2={g.x1} y1={y((a / 9) * 100) + (i % 3) - 1} initial={false} animate={{ y2: run ? y((b / 9) * 100) + (i % 3) - 1 : y((a / 9) * 100), opacity: run ? 0.28 : 0 }} transition={{ duration: 0.9, delay: run ? gi * 0.3 + i * 0.02 : 0, ease: EASE }} stroke={g.c} strokeWidth={1.6} />
          ))}
          <motion.line x1={g.x0} x2={g.x1} y1={y(g.m[0])} initial={false} animate={{ y2: run ? y(g.m[1]) : y(g.m[0]), opacity: run ? 1 : 0 }} transition={{ duration: 1, delay: run ? 0.5 + gi * 0.3 : 0, ease: EASE }} stroke={g.c} strokeWidth={6} strokeLinecap="round" />
          <motion.g initial={false} animate={{ opacity: run ? 1 : 0 }} transition={{ delay: run ? 1.2 + gi * 0.3 : 0 }}>
            <text x={g.x0 - 10} y={y(g.m[0]) + 6} textAnchor="end" fontSize="20" fontWeight="700" fill={g.c}>
              {g.m[0]}
            </text>
            <text x={g.x1 + 10} y={y(g.m[1]) + 6} fontSize="20" fontWeight="700" fill={g.c}>
              {g.m[1]}
            </text>
            <text x={(g.x0 + g.x1) / 2} y={y((g.m[0] + g.m[1]) / 2) - 18} textAnchor="middle" fontSize="22" fontWeight="800" fill={g.c}>
              {g.g} pts
            </text>
          </motion.g>
          <text x={g.x0} y={H - 16} textAnchor="middle" fontSize="15" fill="#76645a">
            pre
          </text>
          <text x={g.x1} y={H - 16} textAnchor="middle" fontSize="15" fill="#76645a">
            post
          </text>
        </g>
      ))}
    </svg>
  );
}
function PrePost({ label, a, b, at, note }: { label: string; a: [number, number]; b: [number, number]; at: number; note: string }) {
  const run = useOn(at);
  const rows: [string, [number, number], string][] = [
    ["A", a, A_C],
    ["B", b, B_C],
  ];
  return (
    <div>
      <p className="text-[20px] font-bold">{label}</p>
      {rows.map(([v, [pre, post], c]) => (
        <div key={v} className="mt-1.5 grid grid-cols-[24px_1fr_96px] items-center gap-2">
          <span className="text-[16px] font-bold" style={{ color: c }}>
            {v}
          </span>
          <div className="relative h-[16px] rounded-md bg-ink/[0.07]">
            <motion.div className="absolute inset-y-0 left-0 rounded-md" style={{ background: c }} initial={false} animate={{ width: run ? `${post}%` : "0%" }} transition={{ duration: 0.9, ease: EASE }} />
            <motion.div className="absolute -inset-y-1 w-[3px] rounded bg-porcelain ring-1 ring-ink" initial={false} animate={{ left: run ? `${pre}%` : "0%" }} transition={{ duration: 0.9, ease: EASE }} />
          </div>
          <span className="text-[16px] font-semibold tabular-nums">
            {pre} → {post}%
          </span>
        </div>
      ))}
      <p className="mt-1 text-[15px] text-muted">{note}</p>
    </div>
  );
}

function S12() {
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Results, 32 finishers" title="The module works. Writing didn't add more." />
      <div className="mt-7 grid grid-cols-[360px_520px_1fr] gap-10">
        <div className="grid content-start gap-4">
          <div className="rounded-[26px] bg-night p-7 text-porcelain">
            <p className="text-[18px] text-porcelain/70">Everyone, pre → post</p>
            <p className="font-giant mt-3 whitespace-nowrap text-[92px]">
              <CountUp to={71} />→<CountUp to={82} delay={0.4} />
            </p>
            <p className="text-[17px] text-porcelain/70">% correct on 9 scored items</p>
            <span className="mt-4 inline-flex rounded-full bg-ok-tint px-4 py-1.5 text-[18px] font-bold text-ok">+11 points, p &lt; .001</span>
          </div>
          <At at={3.6} className="rounded-[22px] bg-tray px-5 py-4 ring-1 ring-line">
            <p className="text-[16px] font-semibold text-muted">Biggest single items</p>
            <div className="mt-2 grid gap-1.5 text-[17px]">
              <span className="flex justify-between">
                <span>Which vitamins are stored</span>
                <b>38 → 88%</b>
              </span>
              <span className="flex justify-between">
                <span>Calories per gram</span>
                <b>50 → 84%</b>
              </span>
              <span className="flex justify-between text-red-2">
                <span>Foods with several roles</span>
                <b>47 → 50%</b>
              </span>
            </div>
          </At>
        </div>
        <At at={0.9}>
          <Slope at={1.0} />
          <div className="mt-1 flex flex-col items-center gap-1">
            <span className="rounded-full border-2 border-ink/25 px-4 py-1.5 text-[20px] font-bold">A vs B: p = .82, no real difference</span>
            <span className="text-[15px] text-muted">Same answer comparing learners with the same pre-check: B − A = −1 pt</span>
          </div>
        </At>
        <div className="grid content-start gap-6">
          <At at={2.4}>
            <PrePost label="Factual items" a={[52, 83]} b={[50, 77]} at={2.5} note="A +31 pts (p = .005), B +27 pts (p = .041)" />
          </At>
          <At at={3.0}>
            <PrePost label="Applied items" a={[82, 82]} b={[78, 82]} at={3.1} note="A +0, B +4, n.s. Started near 80%: little room" />
          </At>
          <At at={4.2} className="rounded-[22px] bg-ok-tint px-5 py-3.5">
            <p className="text-[18px] font-bold">Learners liked it: 4.4–4.6 of 5</p>
            <p className="text-[15px] leading-snug">No survey item differed. Mental effort A 4.1 vs B 3.6 (p = .10), even though B wrote more.</p>
          </At>
        </div>
      </div>
    </div>
  );
}

/* ───────────── 13 · Where learners slowed down ───────────── */

const LEARN_MIN = [3.7, 2.1, 2.4, 2.5, 2.6];
const TASKS = [
  { t: "Jamie's exam breakfast", a: 97, b: null as number | null },
  { t: "Which one lasts?", a: 74, b: 86 },
  { t: "Size three servings", a: 66, b: 50 },
  { t: "Alex's protein", a: 59, b: 31 },
  { t: "Maya's practice day", a: 44, b: 17 },
  { t: "Read an energy label", a: 40, b: 67 },
  { t: "Riley's lunch", a: 38, b: 25 },
  { t: "Help Lee", a: 28, b: 22 },
  { t: "Plan Jamie's whole day", a: 12, b: 4, hot: true },
  { t: "Pack the buckets", a: 3, b: 3, hot: true },
];
const CORR = [
  { l: "Right on the first try", r: 0.41, p: "p = .021" },
  { l: "Needed a second try", r: -0.46, p: "p = .008" },
  { l: "More practice actions", r: -0.5, p: "p = .003" },
  { l: "Minutes in the lesson", r: 0.04, p: "no link" },
  { l: "Clicks while exploring", r: 0.03, p: "no link" },
];

function S13() {
  const run1 = useOn(0.3);
  const run2 = useOn(1.3);
  const run3 = useOn(2.6);
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Process data, 8,379 logged events" title="Where learners slowed down, and what predicted learning" size={50} />
      <div className="mt-7 grid grid-cols-[380px_1fr_440px] gap-9">
        <div>
          <p className="text-[19px] font-bold">Minutes on Learn slides</p>
          <div className="mt-3 grid gap-2.5">
            {LEARN_MIN.map((m, i) => (
              <div key={i} className="grid grid-cols-[34px_1fr_74px] items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full text-[15px] font-bold" style={{ background: IDEA[i].bg, color: IDEA[i].fg }}>
                  {i + 1}
                </span>
                <GrowBar value={m} max={4} color={i === 0 ? "var(--red)" : "color-mix(in srgb, var(--ink) 50%, transparent)"} run={run1} delay={i * 0.08} height={22} />
                <span className={`whitespace-nowrap text-[18px] font-semibold tabular-nums ${i === 0 ? "text-red-2" : ""}`}>{m} min</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[15px] text-muted">About 15 minutes in all, the same in A and B.</p>
          <At at={3.6} className="mt-5 grid gap-2 rounded-[20px] bg-tray px-4 py-3.5 text-[16px] leading-snug ring-1 ring-line">
            <p className="font-bold">UX in the logs</p>
            <p>
              <b>160 of 160</b> lesson visits reached the last Learn slide before Try-it.
            </p>
            <p>
              <b>4 of the 5</b> who quit left during the lessons.
            </p>
            <p>
              <b>10 of 32</b> finished on a phone; <b>16</b> turned Bo&rsquo;s voice on.
            </p>
          </At>
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <p className="text-[19px] font-bold">Try-it: right on the first try</p>
            <span className="flex gap-3 text-[14px] text-muted">
              <span className="flex items-center gap-1">
                <i className="h-2.5 w-2.5 rounded-sm bg-ok" />
                first
              </span>
              <span className="flex items-center gap-1">
                <i className="h-2.5 w-2.5 rounded-sm bg-ink/35" />
                second, of misses
              </span>
            </span>
          </div>
          <div className="mt-3 grid gap-1.5">
            {TASKS.map((tk, i) => (
              <div key={tk.t} className={`grid grid-cols-[200px_1fr_48px] items-center gap-2 rounded-lg px-1.5 py-0.5 ${tk.hot ? "bg-wrong-tint" : ""}`}>
                <span className={`text-[16px] ${tk.hot ? "font-bold text-red-2" : ""}`}>{tk.t}</span>
                <div className="grid gap-[3px]">
                  <GrowBar value={tk.a} color={tk.hot ? "var(--red)" : "var(--ok)"} run={run2} delay={i * 0.05} height={13} />
                  {tk.b !== null && <GrowBar value={tk.b} color="color-mix(in srgb, var(--ink) 35%, transparent)" run={run2} delay={0.3 + i * 0.05} height={5} />}
                </div>
                <span className={`text-[16px] font-semibold tabular-nums ${tk.hot ? "text-red-2" : ""}`}>{tk.a}%</span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[15px] text-muted">The two hardest are the skills the CTA flagged. The second try fixed only 25% of misses.</p>
        </div>
        <div>
          <p className="text-[19px] font-bold">What goes with a higher post-check</p>
          <div className="relative mt-3 grid gap-2.5">
            <div className="absolute bottom-0 left-1/2 top-0 w-px bg-ink/30" />
            {CORR.map((c, i) => (
              <div key={c.l}>
                <p className="text-[15.5px]">
                  {c.l} <span className="text-muted">({c.p})</span>
                </p>
                <div className="relative h-[16px]">
                  <motion.div className="absolute top-0 h-full rounded" style={{ background: c.r > 0.2 ? "var(--ok)" : c.r < -0.2 ? "var(--red)" : "#bfae9c", ...(c.r >= 0 ? { left: "50%" } : { right: "50%" }) }} initial={false} animate={{ width: run3 ? `${Math.max(1.5, Math.abs(c.r) * 100)}%` : "0%" }} transition={{ delay: i * 0.1, duration: 0.8, ease: EASE }} />
                </div>
              </div>
            ))}
          </div>
          <At at={3.4} className="mt-4 rounded-[20px] bg-night px-4 py-3.5 text-[16px] leading-snug text-porcelain">
            First-try accuracy adds beyond the pre-check (p = .018): stronger practicers gained <b>+13</b> vs <b>+9</b> pts. Longer reading → better first try, <b>48% vs 43%</b> (p = .036).
          </At>
        </div>
      </div>
    </div>
  );
}

/* ───────────── 14 · Why A ≈ B ───────────── */

function Waffle({ at }: { at: number }) {
  const run = useOn(at);
  return (
    <div className="grid max-w-[460px] grid-cols-[repeat(20,1fr)] gap-[4px]">
      {Array.from({ length: 80 }).map((_, i) => (
        <motion.i key={i} className={`block aspect-square rounded-[3px] ${i < 46 ? "bg-red" : "bg-ink/12"}`} initial={false} animate={{ scale: run ? 1 : 0 }} transition={{ delay: run ? i * 0.008 : 0, type: "spring", stiffness: 500, damping: 24 }} />
      ))}
    </div>
  );
}

function S14() {
  const r16 = useOn(1.6);
  const r22 = useOn(2.2);
  const R = [
    {
      h: "B wrote before feedback",
      body: (
        <>
          <Waffle at={0.6} />
          <p className="mt-2 text-[17px]">
            <b className="text-red-2">46 of 80</b> explanations (58%) defended a wrong first answer; those covered fewer expert points (46% vs 54%).
          </p>
        </>
      ),
      next: "Explain after feedback",
    },
    {
      h: "Explanations were short",
      body: (
        <div className="grid gap-2 text-[17px]">
          <p className="rounded-xl bg-cream-2 px-3 py-2 text-[16px]">About 55 characters, one short sentence, was typical.</p>
          <p>
            Learners ticked about half (<b>49%</b>) of the expert&rsquo;s points, and ticking more did not predict gain (p = .43).
          </p>
        </div>
      ),
      next: "Ask for both the idea and the why",
    },
    {
      h: "KLI: the gains were facts",
      body: (
        <div className="grid gap-2 text-[17px]">
          <div className="grid grid-cols-[130px_1fr_50px] items-center gap-2">
            <span>Facts, pre</span>
            <GrowBar value={51} color="color-mix(in srgb, var(--ink) 40%, transparent)" run={r16} height={16} />
            <b>51%</b>
          </div>
          <div className="grid grid-cols-[130px_1fr_50px] items-center gap-2">
            <span>Applied, pre</span>
            <GrowBar value={80} color="var(--ink)" run={r16} delay={0.1} height={16} />
            <b>80%</b>
          </div>
          <p>Self-explanation helps with principles; our gains came from facts, and applied items had little room.</p>
        </div>
      ),
      next: "Harder transfer items",
    },
    {
      h: "16 per group sees only big effects",
      body: (
        <div className="grid gap-2 text-[17px]">
          <p>
            We could detect about <b>d = 1.0</b>. Typical self-explanation effects are near <b>d = 0.5</b>, which needs about 64 per group.
          </p>
          <div className="flex items-center gap-3">
            <GrowBar value={16} max={64} color="var(--red)" run={r22} height={14} />
            <span className="whitespace-nowrap text-muted">16 of 64</span>
          </div>
        </div>
      ),
      next: "More learners per group",
    },
  ];
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Prepare to be wrong" title="Why A ≈ B, and what we'd change" />
      <div className="mt-7 grid grid-cols-2 gap-5">
        {R.map((r, i) => (
          <At key={r.h} at={0.3 + i * 0.5} className="flex h-[300px] flex-col rounded-[26px] bg-tray px-7 py-5 ring-1 ring-line">
            <div className="flex items-baseline gap-3">
              <span className="font-giant text-[50px] text-red">{i + 1}</span>
              <p className="text-[25px] font-bold leading-tight">{r.h}</p>
            </div>
            <div className="mt-2 flex-1">{r.body}</div>
            <p className="flex items-center gap-2 text-[18px] font-semibold text-ok">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-ok text-[13px] text-white">→</span>
              Next time: {r.next}
            </p>
          </At>
        ))}
      </div>
    </div>
  );
}

/* ───────────── 15 · Thank you ───────────── */

function S15() {
  const still = useStill();
  const [svg, setSvg] = useState("");
  const t = useSeconds({ loop: 6, stillAt: 3 });
  useEffect(() => {
    QRCode.toString(MODULE_URL, { type: "svg", margin: 0, color: { dark: "#24160f", light: "#00000000" }, errorCorrectionLevel: "M" }).then(setSvg);
  }, []);
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: IDEA[4].bg, color: IDEA[4].fg }}>
      <div className="grain absolute inset-0 opacity-40" />
      <div className="absolute left-[96px] top-[150px]">
        <h2 className="font-giant text-[190px]">Thank you</h2>
        <p className="mt-8 max-w-[680px] text-[34px] leading-snug text-[#f4e7d3]/85">Scan to try the module. We&rsquo;re happy to take questions.</p>
        <p className="mt-12 text-[24px] text-[#f4e7d3]/60">Lexuan Pan and Ruilin Wu</p>
      </div>
      <motion.div className="absolute right-[90px] top-[170px] w-[380px] rounded-[36px] bg-porcelain p-8 text-ink" initial={{ opacity: 0, rotate: 4, y: 30 }} animate={{ opacity: 1, rotate: -2, y: 0 }} transition={{ type: "spring", stiffness: 160, damping: 16 }}>
        <div className="aspect-square w-full" dangerouslySetInnerHTML={{ __html: svg }} />
        <p className="mt-5 whitespace-nowrap text-center text-[16.5px] font-semibold">nutrition-module-abtest-v2.vercel.app</p>
      </motion.div>
      <div className="absolute bottom-[70px] right-[520px] h-[230px] w-[230px]">
        <Bowl mood="happy" react={!still && t > 0.4 && t < 2.2 ? "wave" : null} />
      </div>
    </div>
  );
}

export const SLIDE_VIEWS: ((p: SlideProps) => React.ReactNode)[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15];

export function SlideView({ index, ...p }: SlideProps & { index: number }) {
  const V = SLIDE_VIEWS[index];
  return <V {...p} />;
}
