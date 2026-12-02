"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import QRCode from "qrcode";
import { Bowl } from "@/components/BoArt";
import { IDEA_SCENES } from "@/components/home/BigIdeas";
import { MODULE_URL } from "./content";
import { At, EASE, GrowBar, prog, useCount, useOn, useSeconds, useStill } from "./kit";
import { Ballet } from "./auto/Ballet";
import { LessonScenes } from "./auto/LessonScenes";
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
const LESSON = ["What's in your food", "What makes a meal last", "What your body needs", "How much is on the plate", "Real life"];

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

/** "Goal 3" chip in the lesson's colour. */
function GoalChip({ i, sub = true, className = "" }: { i: number; sub?: boolean; className?: string }) {
  const s = IDEA[i];
  return (
    <div className={`flex items-center gap-3 rounded-2xl px-4 py-2.5 ${className}`} style={{ background: s.bg, color: s.fg }}>
      <span className="font-giant text-[38px]" style={{ color: s.accent }}>
        {i + 1}
      </span>
      <span className="leading-tight">
        <span className="block text-[17px] font-bold">Goal {i + 1}</span>
        {sub && <span className="block text-[14px] opacity-75">Lesson {i + 1}: {LESSON[i]}</span>}
      </span>
    </div>
  );
}

/* ───────────── 1 · Title ───────────── */

function S1() {
  return <Ballet />;
}

/* ───────────── 2 · Problem, target learners, domain ───────────── */

function S2() {
  return (
    <div className={`relative grid h-full w-full grid-cols-[1fr_520px] gap-14 ${pad}`}>
      <div>
        <p className="text-[21px] font-semibold text-red-2">The problem</p>
        <h2 className="font-giant mt-4 text-[90px] text-ink">Knowing nutrition facts is not enough to choose a better meal.</h2>
        <div className="mt-8 grid gap-3">
          <At at={0.8} x={-16} y={0} className="flex items-start gap-4 border-l-4 border-red pl-5">
            <p className="text-[22px] leading-snug">
              A cooking show for off-campus college students raised nutrition knowledge but <b>barely changed what they ate</b>.
              <span className="mt-1 block text-[15px] text-muted">Good Grubbin&rsquo;: impact of a TV cooking show for college students living off campus</span>
            </p>
          </At>
          <At at={1.8} x={-16} y={0} className="flex items-start gap-4 border-l-4 border-ok pl-5">
            <p className="text-[22px] leading-snug">
              Modules that <b>practice decisions</b> improved students&rsquo; reasoning about food choices.
              <span className="mt-1 block text-[15px] text-muted">Using interactive nutrition modules to increase critical thinking skills in college courses</span>
            </p>
          </At>
        </div>
        <div className="mt-7 grid grid-cols-2 gap-4">
          <At at={2.8} className="card rounded-[22px] px-5 py-4">
            <p className="text-[15px] font-semibold text-muted">Target learners</p>
            <p className="mt-1 text-[19px] leading-snug">College students, 18+, no formal nutrition training, now deciding what, when and how much to eat on their own.</p>
          </At>
          <At at={3.3} className="card rounded-[22px] px-5 py-4">
            <p className="text-[15px] font-semibold text-muted">Domain and unit</p>
            <p className="mt-1 text-[19px] leading-snug">Practical everyday nutrition: one 30-minute web unit of five lessons, from the Dietary Guidelines 2025–2030 and the Harvard Healthy Eating Plate.</p>
          </At>
        </div>
      </div>
      <div>
        <p className="mb-3 text-[20px] font-semibold">One unit, five lessons</p>
        <LessonScenes />
        <p className="mt-2 text-[14px] text-muted">In the module, each lesson is called a &ldquo;big idea&rdquo;.</p>
      </div>
    </div>
  );
}

/* ───────────── 3 · Learning goals → KCs → items ───────────── */

type KcType = "fact" | "concept" | "principle" | "skill";
const KT: Record<KcType, string> = { fact: "#76645a", concept: "#b86e00", principle: "#4f7a2b", skill: "#8f1d3a" };
const GOALS: { goal: string; kcs: [string, KcType][]; items: [string, string][] }[] = [
  { goal: "identify each food's nutrient roles and estimate energy at 4 / 4 / 9 kcal per gram", kcs: [["Energy per gram", "fact"], ["Foods with several roles", "concept"]], items: [["Q2", "fact"], ["Q5", "applied"]] },
  { goal: "choose a snack or meal with steady energy, and explain why", kcs: [["What makes a meal digest slowly", "principle"], ["Explaining a choice", "skill"]], items: [["Q1", "applied"], ["Q9", "written"]] },
  { goal: "tell which vitamins the body stores, and spread protein across the day", kcs: [["What the body stores", "fact"], ["Spread protein across the day", "principle"]], items: [["Q3", "fact"], ["Q4", "applied"]] },
  { goal: "compare foods by nutrients per calorie and by fat type", kcs: [["Same calories, different nutrients", "concept"], ["Saturated vs unsaturated fat", "fact"]], items: [["Q7", "applied"], ["Q8", "fact"]] },
  { goal: "plan when to eat and drink around a day's schedule", kcs: [["Timing for what comes next", "principle"], ["Water through the day", "skill"]], items: [["Q6", "applied"], ["Q10", "applied"]] },
];

function S3() {
  const n = useCount(2100, 2.2);
  const hot = n === 0 || n === 9999 ? -1 : (n - 1) % 5;
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Learning goals, knowledge components, assessment" title="Given a realistic case, the learner can …" />
      <div className="mt-3 grid grid-cols-[270px_1fr_440px_180px] gap-x-6 px-4 text-[15px] font-semibold text-muted">
        <span>Learning goal</span>
        <span />
        <span>Knowledge components (KLI type)</span>
        <span>Pre/post items</span>
      </div>
      <div className="mt-2 grid gap-2.5">
        {GOALS.map((g, i) => {
          const on = hot === i;
          return (
            <At key={i} at={0.2 + i * 0.15} x={-20} y={0}>
              <motion.div className="grid grid-cols-[270px_1fr_440px_180px] items-center gap-6 rounded-[22px] py-2.5 pl-3 pr-4" animate={{ backgroundColor: on ? "#fffaf1" : "rgba(255,250,241,0.4)", boxShadow: on ? `0 0 0 3px ${IDEA[i].accent}, 0 18px 36px -26px rgba(60,20,10,.5)` : "0 0 0 1px rgba(36,22,15,0.06)" }} transition={{ duration: 0.35 }}>
                <GoalChip i={i} />
                <p className="text-[21px] leading-snug">{g.goal}</p>
                <div className="grid gap-1.5">
                  {g.kcs.map(([k, t]) => (
                    <span key={k} className="flex items-center justify-between gap-3 rounded-xl bg-cream-2/70 px-3 py-1.5 text-[17px]">
                      {k}
                      <span className="text-[13px] font-semibold" style={{ color: KT[t] }}>
                        {t}
                      </span>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  {g.items.map(([q, kind]) => (
                    <span key={q} className="flex-1 rounded-xl bg-night px-2 py-1.5 text-center text-porcelain">
                      <span className="block text-[20px] font-bold">{q}</span>
                      <span className="block text-[12px] font-semibold" style={{ color: kind === "fact" ? "#e2d3b9" : kind === "written" ? "#ff9b87" : "#b9d99a" }}>
                        {kind}
                      </span>
                    </span>
                  ))}
                </div>
              </motion.div>
            </At>
          );
        })}
      </div>
      <At at={1.6} className="absolute bottom-[92px] left-[80px] right-[80px] flex flex-wrap items-center gap-x-6 gap-y-1 text-[16px] text-muted">
        <span>
          <span className="font-semibold text-ink">Content:</span> Dietary Guidelines 2025–2030, Harvard Healthy Eating Plate
        </span>
        <span>
          <span className="font-semibold text-ink">Standards:</span> SHAPE America 1 (use health information), 5 (make decisions)
        </span>
        <span>
          <span className="font-semibold text-ink">Assessment:</span> 10 matched pre/post items, 3 fact, 6 applied, 1 written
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
  const stage = Math.min(2, useCount(900) - 1);
  const ex = Math.min(6, useCount(330, 2.6));
  const nv = Math.min(6, useCount(900, 5.0));
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Cognitive task analysis" title="Both could name protein foods. Only the expert could use them." size={52} />
      <div className="mt-6 flex items-stretch gap-3">
        {STAGES.map((s, i) => (
          <motion.div key={s.t} className="flex flex-1 items-start gap-3 rounded-[18px] px-4 py-3" animate={{ backgroundColor: i <= stage ? (i === 2 ? "#24160f" : "#fffaf1") : "rgba(255,250,241,0.3)", color: i === 2 && i <= stage ? "#f4ecdd" : "#24160f", opacity: i <= stage ? 1 : 0.35 }}>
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
            <At key={m.h} at={6.5 + i * 0.9} x={20} y={0} className={`rounded-[18px] px-4 py-3 ${i === 2 ? "bg-[#f1d98f]" : "card"}`}>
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
  const n = useCount(2000);
  const h = HANDS[Math.max(0, n === 9999 ? 0 : n) % 4];
  return (
    <div className="flex h-full items-center gap-4 px-5">
      <AnimatePresence mode="wait">
        <motion.div key={h.img} className="flex items-center gap-3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          <img src={`/food/${h.img}.webp`} alt="" className="illus h-16 w-16 object-contain" />
          <span className="text-[24px] font-bold text-muted">=</span>
          <img src={`/food/${h.food}.webp`} alt="" className="illus h-14 w-14 object-contain" />
          <span>
            <span className="block text-[18px] font-bold">{h.n}</span>
            <span className="block text-[14px] text-muted">{h.a}</span>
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
      <p className="text-[15px] font-semibold text-white">Which idea does your choice use, and why does it help here?</p>
      <div className="min-h-[48px] rounded-xl bg-white/95 px-3 py-2 text-[14.5px] leading-snug text-ink">
        {typed}
        <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[2px] animate-pulse bg-ink" />
      </div>
    </div>
  );
}

function S5() {
  const rows = [
    { f: "Didn't know what “food energy” means", q: "“What is food energy anyway?”", move: "Lesson 1 teaches energy per gram with a worked example", kc: "KC: energy per gram · Goal 1", demo: <WorkedDemo />, tone: IDEA[0] },
    { f: "Changed foods, never amounts", q: "Added vegetables, kept the full plate of rice", move: "Lesson 4 teaches hand portions: adjust amounts, don't delete roles", kc: "Practiced in “Size three servings”", demo: <HandsDemo />, tone: IDEA[3] },
    { f: "Named roles but couldn't justify them", q: "“I put like proteins into it… those are good, right?”", move: "Explaining a choice: test item 9, and the step version B adds", kc: "KC: explaining a choice · Goal 2", demo: <PromptDemo />, tone: null },
  ];
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="CTA → design → KCs" title="Because our CTA showed …, we designed …" />
      <div className="mt-7 grid gap-4">
        {rows.map((r, i) => (
          <At key={i} at={0.3 + i * 1.0} x={-24} y={0}>
            <div className="grid h-[156px] grid-cols-[440px_48px_1fr_400px] items-stretch gap-4">
              <div className="card flex flex-col justify-center rounded-[22px] rounded-bl-md px-6">
                <p className="text-[16px] font-semibold text-red-2">{r.f}</p>
                <p className="mt-1 text-[22px] font-medium leading-snug">{r.q}</p>
              </div>
              <div className="grid place-items-center">
                <svg width="48" height="30" viewBox="0 0 48 30">
                  <path d="M2 15 H40 M30 5 L42 15 L30 25" stroke={r.tone ? "#24160f" : "#c8402a"} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex flex-col justify-center rounded-[22px] px-6" style={r.tone ? { background: r.tone.bg, color: r.tone.fg } : { background: "#c8402a", color: "#fff" }}>
                <p className="text-[23px] font-semibold leading-snug">{r.move}</p>
                <p className="mt-1.5 text-[15px] font-semibold opacity-70">{r.kc}</p>
              </div>
              <div className={`overflow-hidden rounded-[22px] ${r.tone ? "card" : "bg-red-2"}`}>{r.demo}</div>
            </div>
          </At>
        ))}
      </div>
      <At at={3.4} className="mt-5 grid grid-cols-[250px_1fr_1fr_1fr] items-stretch gap-3 text-[16px] leading-snug">
        <span className="self-center font-semibold">The CTA&rsquo;s KCs, after the two dietitians</span>
        <span className="rounded-2xl bg-ok-tint px-4 py-2"><b>Kept and tested:</b> food roles, food energy, explaining a choice, whole-day timing</span>
        <span className="rounded-2xl bg-[#f1d98f] px-4 py-2"><b>Taught, not tested:</b> adjusting portions by hand</span>
        <span className="rounded-2xl bg-ink/[0.07] px-4 py-2"><b>Dropped:</b> goal-to-criteria and current vs target, which belonged to prescribing a full plan</span>
      </At>
    </div>
  );
}

/* ───────────── 6 · Built backward ───────────── */

const CHAIN = [
  { kcs: "Energy per gram\nFoods with several roles", items: "Q2 Energy per gram\nQ5 Several roles", tries: "Read an energy label\nPack the buckets", lessons: "Four buckets, energy per gram, the granola bar" },
  { kcs: "Digests fast or slow\nExplaining a choice", items: "Q1 Steadiest snack\nQ9 Explain why", tries: "Jamie's exam breakfast\nWhich one lasts?", lessons: "Follow one spoonful, then slow it down" },
  { kcs: "What the body stores\nSpread protein", items: "Q3 Stored or not\nQ4 Spreading protein", tries: "Alex's protein\nMaya's practice day", lessons: "Stored vs daily nutrients, energy use" },
  { kcs: "Same calories, different nutrients\nFat types", items: "Q7 Per 200 kcal\nQ8 Fat types", tries: "Size three servings\nRiley's lunch", lessons: "Hand portions, same calories, fats" },
  { kcs: "Timing for what comes next\nWater through the day", items: "Q6 Before an exam\nQ10 Practice-day water", tries: "Plan Jamie's whole day\nHelp Lee", lessons: "Timing around class and practice" },
];
const BUILD = ["Learning goal", "KCs", "Test items", "Try-it practice", "Lesson"];

function S6() {
  const n = useCount(2400, 1);
  const col = n === 0 || n === 9999 ? -1 : (n - 1) % 5;
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Backward design" title="Goal, then KCs, then the test, then practice, then the lesson" size={50} />
      <div className="mt-6 grid grid-cols-[170px_repeat(5,1fr)] gap-x-3 gap-y-2">
        <span />
        {IDEA.map((s, i) => (
          <motion.div key={s.n} animate={{ y: col === i ? -5 : 0, opacity: col === -1 || col === i ? 1 : 0.5 }}>
            <GoalChip i={i} sub={false} className="py-2" />
          </motion.div>
        ))}
        {BUILD.map((row, ri) => (
          <div key={row} className="contents">
            <div className="flex items-center gap-2.5 text-[18px] font-semibold">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink text-[13px] text-porcelain">{ri + 1}</span>
              {row}
            </div>
            {CHAIN.map((c, ci) => {
              const on = col === ci;
              const body = ri === 0 ? GOALS[ci].goal : ri === 1 ? c.kcs : ri === 2 ? c.items : ri === 3 ? c.tries : `Lesson ${ci + 1}: ${c.lessons}`;
              return (
                <motion.div key={ci} className="relative whitespace-pre-line rounded-[16px] px-3.5 py-2.5 text-[15.5px] leading-snug" animate={{ opacity: col === -1 || on ? 1 : 0.28, backgroundColor: on ? "#fffaf1" : "rgba(255,250,241,0.45)", boxShadow: on ? `0 0 0 3px ${IDEA[ci].accent}` : "0 0 0 1px rgba(36,22,15,0.07)" }} transition={{ duration: 0.3, delay: on ? ri * 0.14 : 0 }}>
                  {ri === 0 ? <span className="font-semibold">{body}</span> : body}
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
      <At at={1.2} className="absolute bottom-[90px] left-[80px] right-[80px] flex items-center gap-4 text-[20px]">
        <span className="shrink-0 rounded-full bg-ink px-4 py-1.5 font-semibold text-porcelain">Every learning goal is tested twice</span>
        <span className="text-muted">Lessons were written last, so every slide answers to a goal, a KC and a test item.</span>
      </At>
    </div>
  );
}

/* ───────────── 7 · Five rounds of iteration ───────────── */

const ROUNDS = [
  { who: "Google Form pilot", sub: "4 testers, novice to expert", heard: "Some questions feel repetitive; the expert found it easy", did: "Cut repeats; made items harder through application, not obscure facts" },
  { who: "Dietitian 1", sub: "Jessica Rea, CMU nutrition", heard: "A real plan depends on health, allergies, access, medication", did: "No prescribed fat-loss or muscle-gain plans: everyday decisions and principles" },
  { who: "Two learner tests", sub: "think-aloud on the site", heard: "A tester clicked through without reading; feedback missed their choice", did: "Concept before practice, each step locked, feedback answers the learner's own choice" },
  { who: "Dietitian 2", sub: "Barbara, nutrition expert", heard: "Equations and BMI won't help students; eat about every 4 hours", did: "Three parts of energy use, meal timing added, plain definitions with food examples" },
  { who: "Study pilot", sub: "full run before launch", heard: "Hints gave answers away; “I'm not sure” and topic labels invited guessing", did: "Hints point where to look; “not sure” and labels removed; 2 items per goal" },
];
const BEFORE = ["What's in your food", "What your body uses: BMR, TDEE, BMI", "Portions by hand", "Adjust a plate"];

function S7() {
  const reached = Math.min(5, useCount(1500, 0.4));
  const morph = useOn(8.6);
  const still = useStill();
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Iteration" title="Five rounds of testing, and what each one changed" size={52} />
      <div className="relative mt-8">
        <div className="absolute left-[24px] right-[24px] top-[22px] h-[4px] rounded bg-ink/10" />
        <motion.div className="absolute left-[24px] top-[22px] h-[4px] rounded bg-red" initial={false} animate={{ width: `${(Math.max(0, reached - 1) / 4) * 80}%` }} transition={{ duration: 0.8, ease: EASE }} />
        <div className="relative grid grid-cols-5 gap-4">
          {ROUNDS.map((r, i) => {
            const on = reached > i;
            return (
              <div key={r.who}>
                <motion.span className="grid h-[48px] w-[48px] place-items-center rounded-full text-[20px] font-bold" animate={{ backgroundColor: on ? "#c8402a" : "#ebdfc8", color: on ? "#ffffff" : "#76645a", scale: on && reached === i + 1 && !still ? 1.15 : 1 }}>
                  {i + 1}
                </motion.span>
                <p className="mt-3 text-[23px] font-bold leading-tight">{r.who}</p>
                <p className="text-[15px] text-muted">{r.sub}</p>
                <At at={0.6 + i * 1.5} className="card mt-3 rounded-[18px] px-4 py-4">
                  <p className="text-[13px] font-semibold text-muted">What we heard</p>
                  <p className="text-[17.5px] leading-snug">{r.heard}</p>
                  <div className="my-2 h-px bg-line" />
                  <p className="text-[13px] font-semibold text-red-2">What changed</p>
                  <p className="text-[18px] font-semibold leading-snug">{r.did}</p>
                </At>
              </div>
            );
          })}
        </div>
      </div>
      <At at={7.8} className="mt-9 flex items-center gap-5 rounded-[22px] bg-night px-6 py-4 text-porcelain">
        <div className="w-[150px] shrink-0 text-[16px] font-semibold leading-tight text-porcelain/70">{morph ? "The module, final" : "The module, Milestone 4"}</div>
        <div className="relative h-[50px] flex-1">
          <motion.div className="absolute inset-0 flex gap-2" initial={false} animate={{ opacity: morph ? 0 : 1 }}>
            {BEFORE.map((b, i) => (
              <span key={b} className={`flex flex-1 items-center justify-center rounded-xl px-2 text-center text-[15px] ${i === 1 ? "bg-red/40 line-through decoration-2" : "bg-white/10"}`}>
                {b}
              </span>
            ))}
          </motion.div>
          <motion.div className="absolute inset-0 flex gap-2" initial={false} animate={{ opacity: morph ? 1 : 0 }}>
            {IDEA.map((s, i) => (
              <span key={s.n} className="flex flex-1 flex-col items-center justify-center rounded-xl leading-tight ring-1 ring-white/25" style={{ background: s.bg, color: s.fg }}>
                <span className="text-[12px] font-semibold opacity-70">Lesson {i + 1}</span>
                <span className="whitespace-nowrap text-[14px] font-semibold">{LESSON[i]}</span>
              </span>
            ))}
          </motion.div>
        </div>
        <span className="shrink-0 rounded-full bg-white/10 px-3 py-1.5 text-[14px]">Coherence: equations, BMI cut</span>
      </At>
    </div>
  );
}

/* ───────────── 8 · Design and principles (demo 1) ───────────── */

function S8() {
  return (
    <div className="relative grid h-full w-full grid-cols-[760px_1fr] gap-8 px-[80px] pb-[90px] pt-[52px]">
      <div>
        <Head k="Course principles, on the real screens" title="The module's design" size={50} />
        <div className="card mt-5 overflow-hidden rounded-[26px] px-5 pb-3 pt-4">
          <div className="mb-2 flex items-center gap-2 text-[16px] font-semibold">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute h-full w-full animate-ping rounded-full bg-red opacity-60" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-red" />
            </span>
            Lesson 5, Jamie&rsquo;s day: practice by doing, feedback at once
          </div>
          <div style={{ zoom: 0.83 }}>
            <AutoJamie />
          </div>
        </div>
      </div>
      <div className="grid h-[752px] grid-cols-2 grid-rows-3 gap-3 pt-1">
        <Tile principle="Pretraining: lesson 1's key terms, reused later" evidence={<>Calories per gram: <b>50% → 84%</b> on the test</>}>
          <PretrainDemo />
        </Tile>
        <Tile principle="Segmenting: short lessons, practice after" evidence={<><b>160 of 160</b> visits finished Learn first; longer reading → better first try (<b>48% vs 43%</b>)</>}>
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

/* ───────────── 9 · Why self-explanation ───────────── */

function S9() {
  const lit = Math.min(4, useCount(900, 0.3));
  const cards = [
    { k: "Learning goal 2", b: "Choose a snack or meal with steady energy, and explain why", tone: { background: IDEA[1].bg, color: IDEA[1].fg } },
    { k: "CTA gap", b: "“I put like proteins into it… those are good, right?” She could choose, not say why.", tone: { background: "#fffaf1", boxShadow: "0 0 0 1px rgba(36,22,15,.06), 0 18px 36px -26px rgba(60,20,10,.5)" } },
    { k: "Version B's prompt", b: "“Which idea does your choice use, and why does it help here?”", tone: { background: "#c8402a", color: "#ffffff" } },
    { k: "Test item 9", b: "Riley eats a plain white roll before a 3-hour class. In one sentence, why could peanut butter help?", tone: { background: "#24160f", color: "#f4ecdd" } },
  ];
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="The A/B test: why this principle" title="Goal, gap, treatment and measure line up" />
      <div className="relative mt-10 grid grid-cols-4 gap-8">
        <div className="absolute left-[10%] right-[10%] top-1/2 h-[4px] -translate-y-1/2 rounded bg-ink/10" />
        <motion.div className="absolute left-[10%] top-1/2 h-[4px] -translate-y-1/2 rounded bg-red" initial={false} animate={{ width: `${(Math.max(0, lit - 1) / 3) * 80}%` }} transition={{ duration: 0.8, ease: EASE }} />
        {cards.map((c, i) => (
          <motion.div key={c.k} className="relative z-10 flex h-[270px] flex-col rounded-[26px] p-6" style={c.tone} initial={false} animate={{ opacity: i < lit ? 1 : 0.15, y: i < lit ? 0 : 16 }} transition={{ ease: EASE, duration: 0.5 }}>
            <p className="text-[18px] font-semibold opacity-75">{c.k}</p>
            <p className="mt-3 text-[24px] font-semibold leading-snug">{c.b}</p>
          </motion.div>
        ))}
      </div>
      <At at={4} className="mt-8 grid grid-cols-[1fr_1fr_1.1fr] gap-5">
        <div className="card rounded-[22px] px-6 py-4">
          <p className="text-[15px] font-semibold text-muted">KLI: facts</p>
          <p className="mt-1 text-[19px] leading-snug">Energy per gram, which vitamins are stored. Improve with practice and feedback, which both versions get.</p>
        </div>
        <div className="rounded-[22px] bg-red-2 px-6 py-4 text-white">
          <p className="text-[15px] font-semibold text-white/75">KLI: principles</p>
          <p className="mt-1 text-[19px] leading-snug">Why a meal lasts, why spread protein. Need sense-making, which self-explanation supports (Chi, 1989, 1994).</p>
        </div>
        <div className="rounded-[22px] bg-night px-6 py-4 text-porcelain">
          <p className="text-[15px] font-semibold text-porcelain/60">Hypothesis</p>
          <p className="mt-1 text-[19px] leading-snug">B gains more than A, most on the applied items and item 9, where reasoning matters.</p>
        </div>
      </At>
    </div>
  );
}

/* ───────────── 10 · Treatment vs control (demo 2) ───────────── */

function S10() {
  return (
    <div className="relative h-full w-full px-[64px] pb-[80px] pt-[44px]">
      <div className="grid grid-cols-[1fr_1fr_1.15fr] items-start gap-5">
        <div>
          <p className="text-[21px] font-semibold text-red-2">Treatment vs control</p>
          <h2 className="font-display mt-1 text-[46px] font-bold leading-[1.0]">Only one step differs</h2>
        </div>
        <At at={0.3} className="card rounded-[18px] px-4 py-3">
          <p className="text-[13px] font-semibold text-muted">Research question</p>
          <p className="text-[16px] leading-snug">Does writing a one-sentence explanation, then comparing it with the expert&rsquo;s, help more than reading the same expert explanation?</p>
        </At>
        <At at={0.6} className="card rounded-[18px] px-4 py-3">
          <p className="text-[13px] font-semibold text-muted">Held constant, and the one change</p>
          <p className="text-[16px] leading-snug">
            Same lessons, tasks, feedback and expert explanation. <span className="font-semibold text-red-2">B adds: write one sentence before feedback, then tick the key points it made</span>, at all 5 Try-it tasks.
          </p>
        </At>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-8">
        {(["A", "B"] as const).map((v) => (
          <div key={v} className="card rounded-[26px] px-5 pb-4 pt-3" style={{ boxShadow: v === "B" ? "0 0 0 3px #c8402a, 0 18px 36px -26px rgba(60,20,10,.5)" : undefined }}>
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
    </div>
  );
}

/* ───────────── 11 · The experiment ───────────── */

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
  const n = useCount(1100);
  const dot = n === 9999 ? 2 : n % 5;
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="The experiment" title="Participants, setup and measures" />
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
          <At at={2.1} className="card grid gap-3 rounded-[22px] p-5">
            <div className="flex items-center gap-4">
              <span className="w-[130px] shrink-0 text-[18px] font-bold">A · control</span>
              <Dots n={16} filled={16} color={A_C} at={2.2} />
            </div>
            <div className="flex items-center gap-4">
              <span className="w-[130px] shrink-0 text-[18px] font-bold text-red-2">B · self-explain</span>
              <Dots n={21} filled={16} color={B_C} at={2.4} />
            </div>
            <p className="text-[16px] leading-snug text-muted">37 consented and started; 32 finished, 16 per version. 5 left, all in B (4 during the lessons, 1 before the pre-check). Groups started equal: pre-check 72% vs 69%, p = .47.</p>
          </At>
        </div>
        <div className="grid content-start gap-4">
          <div className="rounded-[22px] bg-night px-6 pb-5 pt-4 text-porcelain">
            <p className="text-[16px] font-semibold text-porcelain/60">Every learner, about 45 minutes, online</p>
            <div className="mt-3 grid gap-2">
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
          <At at={1.4} className="card rounded-[22px] px-6 py-4">
            <p className="text-[14px] font-semibold text-muted">Assignment</p>
            <p className="mt-1 text-[16px] leading-snug">Each new learner went to the version with fewer people (finished plus active), so the group depended on arrival time, not on who they were.</p>
            <p className="mt-2 text-[14px] font-semibold text-muted">Measures</p>
            <p className="mt-1 text-[16px] leading-snug">Pre/post gain on 9 auto-scored items, factual vs applied subscores, item 9 rated by two raters, every click and minute logged, a 6-item survey</p>
            <p className="mt-2 text-[14px] font-semibold text-muted">Data check</p>
            <p className="mt-1 text-[16px] leading-snug">No test item was skipped. 6 sessions were rushed or interrupted (module under 10 min, median test item under 6 s, or session over 4 h), 3 per group. We report all 32 and re-check without them.</p>
          </At>
        </div>
      </div>
    </div>
  );
}

/* ───────────── 12 · Results ───────────── */

function Dumbbell({ pre, post, color, at, lo = 60, hi = 90, fmt = (v: number) => String(v) }: { pre: number; post: number; color: string; at: number; lo?: number; hi?: number; fmt?: (v: number) => string }) {
  const run = useOn(at);
  const X = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  const ticks = Array.from({ length: Math.floor((hi - lo) / 10) + 1 }, (_, i) => lo + i * 10);
  return (
    <div className="relative mx-10 h-[42px]">
      <div className="absolute inset-x-0 top-1/2 h-px bg-ink/15" />
      {ticks.map((v) => (
        <span key={v} className="absolute top-[31px] -translate-x-1/2 text-[11px] text-muted/70" style={{ left: X(v) }}>
          {v}
        </span>
      ))}
      <motion.div className="absolute top-1/2 h-[8px] -translate-y-1/2 rounded-full" style={{ left: X(Math.min(pre, post)), background: color, opacity: 0.3 }} initial={false} animate={{ width: run ? `${(Math.abs(post - pre) / (hi - lo)) * 100}%` : "0%" }} transition={{ duration: 0.8, ease: EASE }} />
      <span className="absolute top-1/2 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] bg-porcelain" style={{ left: X(pre), borderColor: color }} />
      <span className="absolute top-1/2 -translate-x-[calc(100%+14px)] -translate-y-1/2 text-[16px] text-muted" style={{ left: X(pre) }}>
        {fmt(pre)}
      </span>
      <motion.span className="absolute top-1/2 h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: color }} initial={false} animate={{ left: run ? X(post) : X(pre) }} transition={{ duration: 0.8, ease: EASE }} />
      <motion.span className="absolute top-1/2 -translate-y-1/2 pl-4 text-[18px] font-bold" initial={false} animate={{ left: run ? X(post) : X(pre), opacity: run ? 1 : 0 }} transition={{ duration: 0.8, ease: EASE }}>
        {fmt(post)}
      </motion.span>
    </div>
  );
}

type FRow = { label: string; sub?: string; est: number; lo: number; hi: number; color: string; strong?: boolean; gapBefore?: boolean };
/** Estimates with 95% confidence intervals against a zero line. */
function Forest({ rows, min, max, at, unit = "pts", step = 10 }: { rows: FRow[]; min: number; max: number; at: number; unit?: string; step?: number }) {
  const run = useOn(at);
  const X = (v: number) => `${((v - min) / (max - min)) * 100}%`;
  const ticks: number[] = [];
  for (let v = Math.ceil(min / step) * step; v <= max; v += step) ticks.push(v);
  const f = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(1)}`;
  return (
    <div>
      {rows.map((r, i) => (
        <div key={r.label + (r.sub ?? "")} className={`grid grid-cols-[130px_1fr_175px] items-center gap-3 py-2 ${r.gapBefore ? "mt-3 border-t border-ink/15 pt-4" : ""}`}>
          <span className="leading-tight">
            <span className={`block text-[17px] ${r.strong ? "font-bold" : "font-semibold"}`} style={{ color: r.color }}>
              {r.label}
            </span>
            {r.sub && <span className="block text-[13px] text-muted">{r.sub}</span>}
          </span>
          <div className="relative h-[30px]">
            <div className="absolute inset-y-[-8px] w-[2px] -translate-x-1/2 bg-ink/40" style={{ left: X(0) }} />
            <motion.div className="absolute top-1/2 h-[6px] -translate-y-1/2 rounded-full" style={{ background: r.color, opacity: 0.35 }} initial={false} animate={run ? { left: X(r.lo), width: `${((r.hi - r.lo) / (max - min)) * 100}%` } : { left: X(r.est), width: "0%" }} transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }} />
            <motion.span className="absolute top-1/2 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full ring-[3px] ring-porcelain" style={{ left: X(r.est), background: r.color }} initial={false} animate={{ scale: run ? 1 : 0 }} transition={{ delay: i * 0.12, type: "spring", stiffness: 400, damping: 18 }} />
          </div>
          <span className="whitespace-nowrap text-[16px] tabular-nums">
            <b>{f(r.est)}</b> <span className="text-muted">[{f(r.lo)}, {f(r.hi)}]</span>
          </span>
        </div>
      ))}
      <div className="grid grid-cols-[130px_1fr_175px] gap-3">
        <span />
        <div className="relative h-5">
          {ticks.map((v) => (
            <span key={v} className={`absolute -translate-x-1/2 text-[12px] ${v === 0 ? "font-bold text-ink" : "text-muted"}`} style={{ left: X(v) }}>
              {v > 0 ? `+${v}` : v}
            </span>
          ))}
        </div>
        <span className="text-[12px] text-muted">{unit}, 95% CI</span>
      </div>
    </div>
  );
}

const RESULTS = [
  { g: "A · read", n: 16, pre: 72, post: 83, gain: "+10", p: "p = .011", c: A_C },
  { g: "B · self-explain", n: 16, pre: 69, post: 81, gain: "+12", p: "p = .030", c: B_C },
  { g: "All", n: 32, pre: 70.5, post: 81.6, gain: "+11", p: "p < .001", c: "#4f7a2b" },
];

function S12() {
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Results, 32 finishers" title="Both groups improved. Writing did not add more." size={54} />
      <div className="mt-7 grid grid-cols-[1fr_640px] gap-12">
        <div>
          <div className="grid grid-cols-[200px_1fr_80px_130px] gap-x-4 border-b border-line pb-2 text-[15px] font-semibold text-muted">
            <span>Group</span>
            <span>Pre → post, % correct (9 auto-scored items)</span>
            <span>Gain</span>
            <span>Within group</span>
          </div>
          {RESULTS.map((r, i) => (
            <At key={r.g} at={0.3 + i * 0.5} x={-16} y={0} className={`grid grid-cols-[200px_1fr_80px_130px] items-center gap-x-4 py-4 ${i < 2 ? "border-b border-line/70" : ""}`}>
              <span>
                <span className="block text-[22px] font-bold" style={{ color: r.c }}>
                  {r.g}
                </span>
                <span className="text-[15px] text-muted">n = {r.n}</span>
              </span>
              <Dumbbell pre={r.pre} post={r.post} color={r.c} at={0.5 + i * 0.5} lo={60} hi={90} fmt={(v) => (Number.isInteger(v) ? `${v}` : v.toFixed(1))} />
              <span className="text-[24px] font-bold">{r.gain}</span>
              <span className="w-fit rounded-full bg-ok-tint px-3 py-1 text-[17px] font-bold text-ok">{r.p}</span>
            </At>
          ))}
          <At at={3.4} className="mt-5 rounded-[20px] bg-ok-tint px-5 py-3.5 text-[17px] leading-snug">
            <b>Robust:</b> without the 6 rushed or interrupted sessions, the module gain holds (73% → 84%, p &lt; .001) and A vs B still shows no difference (p = .35).
          </At>
          <At at={3.8} className="mt-3 text-[16px] leading-snug text-muted">
            Ratings 4.4–4.6 of 5 in both groups; no survey item differed. Mental effort A 4.1 vs B 3.6 (p = .10).
          </At>
        </div>
        <At at={1.4} className="card rounded-[26px] px-6 py-5">
          <p className="text-[19px] font-bold">Gain in points, with 95% confidence interval</p>
          <p className="mt-1 text-[15px] text-muted">If the bar clears zero, the gain is real.</p>
          <div className="mt-4">
            <Forest
              at={1.6}
              min={-15}
              max={25}
              rows={[
                { label: "A · read", est: 10.4, lo: 2.8, hi: 18.1, color: A_C },
                { label: "B · self-explain", est: 11.8, lo: 1.3, hi: 22.3, color: B_C },
                { label: "All 32", est: 11.1, lo: 5.0, hi: 17.2, color: "#4f7a2b" },
                { label: "B − A", sub: "Welch p = .82", est: 1.4, lo: -11.1, hi: 13.9, color: "#76645a", strong: true, gapBefore: true },
              ]}
            />
          </div>
          <p className="mt-4 rounded-2xl bg-night px-4 py-3 text-[16px] leading-snug text-porcelain">
            B − A crosses zero: no difference. The interval also rules out a benefit from writing larger than about 14 points. Groups started equal (p = .47).
          </p>
        </At>
      </div>
    </div>
  );
}

/* ───────────── 13 · Where the gain came from ───────────── */

const TASKS = [
  { t: "Jamie's exam breakfast", a: 97 },
  { t: "Which one lasts?", a: 74 },
  { t: "Size three servings", a: 66 },
  { t: "Alex's protein", a: 59 },
  { t: "Maya's practice day", a: 44 },
  { t: "Read an energy label", a: 40 },
  { t: "Riley's lunch", a: 38 },
  { t: "Help Lee", a: 28 },
  { t: "Plan Jamie's whole day", a: 12, hot: true },
  { t: "Pack the buckets", a: 3, hot: true },
];

function S13() {
  const run = useOn(3.0);
  const sub = [
    { k: "Factual", g: "A", pre: 52, post: 83, p: "p = .005", c: A_C },
    { k: "Factual", g: "B", pre: 50, post: 77, p: "p = .041", c: B_C },
    { k: "Applied", g: "A", pre: 82, post: 82, p: "n.s.", c: A_C },
    { k: "Applied", g: "B", pre: 78, post: 82, p: "n.s.", c: B_C },
  ];
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Where the gain came from" title="Facts moved a lot. Applied items barely moved." size={52} />
      <div className="mt-6 grid grid-cols-[460px_600px_1fr] gap-8">
        <div>
          <p className="text-[15px] font-semibold text-muted">Pre → post, % correct</p>
          {sub.map((r, i) => (
            <At key={r.k + r.g} at={0.3 + i * 0.3} x={-12} y={0} className={`grid grid-cols-[150px_1fr_60px] items-center gap-2 py-2.5 ${i === 2 ? "mt-2 border-t border-line pt-4" : ""}`}>
              <span className="leading-tight">
                <span className="block text-[16px] font-bold">{r.k}</span>
                <span className="whitespace-nowrap text-[14px] font-bold" style={{ color: r.c }}>
                  {r.g === "A" ? "A · read" : "B · self-explain"}
                </span>
              </span>
              <Dumbbell pre={r.pre} post={r.post} color={r.c} at={0.4 + i * 0.3} lo={40} hi={90} />
              <span className={`text-[14px] font-semibold ${r.p === "n.s." ? "text-muted" : "text-ok"}`}>{r.p}</span>
            </At>
          ))}
          <At at={1.8} className="card mt-3 rounded-[18px] px-4 py-3 text-[16px]">
            <p className="text-[14px] font-semibold text-muted">Single items, all 32</p>
            <span className="mt-1 flex justify-between"><span>Which vitamins are stored</span><b>38 → 88%</b></span>
            <span className="flex justify-between"><span>Calories per gram</span><b>50 → 84%</b></span>
            <span className="flex justify-between text-red-2"><span>Foods with several roles</span><b>47 → 50%</b></span>
            <span className="flex justify-between text-muted"><span>Q1 snack (post version harder)</span><b>94 → 69%</b></span>
          </At>
        </div>
        <At at={1.2} className="card rounded-[26px] px-6 py-5">
          <p className="text-[19px] font-bold">Did writing help? B − A, difference in gain</p>
          <p className="mt-1 text-[15px] text-muted">All 32 learners, and again without the 6 rushed or interrupted sessions.</p>
          <div className="mt-4">
            <Forest
              at={1.5}
              min={-40}
              max={30}
              step={20}
              rows={[
                { label: "Factual", sub: "all 32", est: -4.2, lo: -35.2, hi: 26.8, color: "#76645a" },
                { label: "Factual", sub: "26, cleaned", est: -10.3, lo: -38.0, hi: 17.5, color: "#a58a7c" },
                { label: "Applied", sub: "all 32", est: 4.2, lo: -9.3, hi: 17.7, color: B_C, gapBefore: true },
                { label: "Applied", sub: "26, cleaned", est: -2.6, lo: -15.4, hi: 10.3, color: "#e08a76" },
              ]}
            />
          </div>
          <p className="mt-4 rounded-2xl bg-night px-4 py-3 text-[16px] leading-snug text-porcelain">
            On applied items B gained 4 points more, the direction we predicted, but the interval crosses zero (p = .53) and the edge turns to −3 without the flagged sessions. The data are <b>consistent with</b> a small benefit; they <b>do not show</b> one.
          </p>
        </At>
        <div>
          <p className="text-[17px] font-bold">How learning happened: Try-it right on the first try</p>
          <div className="mt-2 grid gap-1">
            {TASKS.map((tk, i) => (
              <div key={tk.t} className={`grid grid-cols-[170px_1fr_40px] items-center gap-2 rounded-lg px-1.5 py-0.5 ${tk.hot ? "bg-wrong-tint" : ""}`}>
                <span className={`text-[14.5px] ${tk.hot ? "font-bold text-red-2" : ""}`}>{tk.t}</span>
                <GrowBar value={tk.a} color={tk.hot ? "var(--red)" : "var(--ok)"} run={run} delay={i * 0.05} height={11} />
                <span className={`text-[14.5px] font-semibold tabular-nums ${tk.hot ? "text-red-2" : ""}`}>{tk.a}%</span>
              </div>
            ))}
          </div>
          <At at={3.6} className="mt-3 rounded-[18px] bg-ok-tint px-4 py-3 text-[15.5px] leading-snug">
            First-try accuracy predicts the post-check (<b>ρ = .41</b>), even after the pre-check (p = .018); time and clicks do not. The two hardest tasks are the skills the CTA flagged.
          </At>
        </div>
      </div>
    </div>
  );
}

/* ───────────── 14 · Prepare to be wrong ───────────── */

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
            We could detect about <b>d = 1.0</b>. Typical self-explanation effects are near <b>d = 0.5</b>, which needs about 64 per group. B also had more undergraduates by chance (11 vs 7); adjusting for it does not change the result.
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
      <div className="grid gap-4">
        <Head k="Prepare to be wrong" title="Why A ≈ B, and what we'd change" size={50} />
        <div className="grid grid-cols-2 gap-5 text-[17px] leading-snug">
          <p className="rounded-2xl bg-ok-tint px-4 py-2.5"><b>The data support:</b> the module improved learning in both groups, and the result holds after the data check.</p>
          <p className="rounded-2xl bg-ink/[0.07] px-4 py-2.5"><b>They don&rsquo;t show:</b> an added benefit from writing, overall or on applied items.</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        {R.map((r, i) => (
          <At key={r.h} at={0.3 + i * 0.5} className="card flex h-[258px] flex-col rounded-[26px] px-7 py-4">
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
  const w1 = useOn(0.4);
  const w2 = useOn(2.2);
  const wave = w1 && !w2;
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
      <motion.div className="absolute right-[90px] top-[170px] w-[380px] rounded-[36px] bg-porcelain p-8 text-ink" initial={still ? false : { opacity: 0, rotate: 4, y: 30 }} animate={{ opacity: 1, rotate: -2, y: 0 }} transition={{ type: "spring", stiffness: 160, damping: 16 }}>
        <div className="aspect-square w-full" dangerouslySetInnerHTML={{ __html: svg }} />
        <p className="mt-5 whitespace-nowrap text-center text-[16.5px] font-semibold">nutrition-module-abtest-v2.vercel.app</p>
      </motion.div>
      <div className="absolute bottom-[70px] right-[520px] h-[230px] w-[230px]">
        <Bowl mood="happy" react={!still && wave ? "wave" : null} />
      </div>
    </div>
  );
}

export const SLIDE_VIEWS: ((p: SlideProps) => React.ReactNode)[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15];

export function SlideView({ index, ...p }: SlideProps & { index: number }) {
  const V = SLIDE_VIEWS[index];
  return <V {...p} />;
}

