"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import QRCode from "qrcode";
import { Bowl } from "@/components/BoArt";
import { IDEA_SCENES } from "@/components/home/BigIdeas";
import { MODULE_URL } from "./content";
import { At, CountUp, EASE, GrowBar, prog, useCount, useOn, useSeconds, useStill } from "./kit";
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
const A_C = "#2a6fbf";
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

function Trend({ label, rise, color, at }: { label: string; rise: boolean; color: string; at: number }) {
  const on = useOn(at);
  const d = rise ? "M6 70 C 60 66, 110 40, 214 10" : "M6 48 C 70 46, 140 50, 214 47";
  return (
    <div className="flex items-center gap-4">
      <svg width="230" height="80" viewBox="0 0 230 80" className="shrink-0 overflow-visible">
        <line x1="6" x2="222" y1="76" y2="76" stroke="rgba(36,22,15,.15)" />
        <motion.path d={d} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" initial={false} animate={{ pathLength: on ? 1 : 0 }} transition={{ duration: 1.1, ease: EASE }} />
        <motion.circle r="7" fill={color} cx={214} cy={rise ? 10 : 47} initial={false} animate={{ scale: on ? 1 : 0 }} transition={{ delay: 1.0, type: "spring", stiffness: 400, damping: 15 }} />
      </svg>
      <span className="text-[19px] font-semibold leading-tight">
        {label}
        <span className="block text-[15px] font-bold" style={{ color }}>
          {rise ? "went up" : "barely changed"}
        </span>
      </span>
    </div>
  );
}

function S2() {
  return (
    <div className={`relative grid h-full w-full grid-cols-[1fr_640px] gap-12 ${pad}`}>
      <div className="flex flex-col">
        <p className="text-[21px] font-semibold text-red-2">The problem</p>
        <h2 className="font-giant mt-4 text-[98px] text-ink">Knowing nutrition facts is not enough to choose a better meal.</h2>
        <div className="mt-auto grid grid-cols-2 gap-4">
          <At at={3.0} className="card rounded-[22px] px-5 py-4">
            <p className="text-[15px] font-semibold text-muted">Target learners</p>
            <p className="mt-1 text-[19px] leading-snug">College students, 18+, with no formal nutrition training, now choosing what, when and how much to eat on their own.</p>
          </At>
          <At at={3.4} className="card rounded-[22px] px-5 py-4">
            <p className="text-[15px] font-semibold text-muted">Domain</p>
            <p className="mt-1 text-[19px] leading-snug">Everyday nutrition, from the Dietary Guidelines 2025–2030. SHAPE America Health Education Standards 1 and 5.</p>
          </At>
        </div>
      </div>
      <div className="grid content-start gap-5 pt-2">
        <At at={0.4} x={24} y={0} className="card rounded-[26px] px-6 py-5">
          <p className="text-[19px] font-bold">A TV cooking show for students</p>
          <div className="mt-3 grid gap-2">
            <Trend label="Nutrition knowledge" rise color="#4f7a2b" at={0.8} />
            <Trend label="What they ate" rise={false} color="#c8402a" at={1.2} />
          </div>
          <p className="mt-3 text-[14px] leading-snug text-muted">Clifford et al., 2009, Journal of Nutrition Education and Behavior</p>
        </At>
        <At at={1.8} x={24} y={0} className="rounded-[26px] bg-night px-6 py-5 text-porcelain">
          <p className="text-[19px] font-bold leading-snug">Adding a decision-making framework to online nutrition modules improved college students&rsquo; critical thinking about food choices.</p>
          <div className="mt-3 [&_span]:text-porcelain">
            <Trend label="Critical thinking about food choices" rise color="#e9b949" at={2.2} />
          </div>
          <p className="mt-3 text-[14px] leading-snug text-porcelain/60">McNamara et al., 2020, Journal of Nutrition Education and Behavior</p>
        </At>
        <At at={2.8} className="text-[20px] leading-snug">
          So the unit practices <b>decisions</b>, not only facts.
        </At>
      </div>
    </div>
  );
}


/* ───────────── 4 · CTA ───────────── */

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
      <Head k="To find what’s hard about these goals, we ran a CTA" title="Both could name protein foods. Only the expert could use them." size={52} />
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

const ROUNDS = [
  { who: "Google Form pilot", sub: "4 testers, novice to expert", heard: "Some questions feel repetitive; the expert found it easy", did: "Cut repeats; made items harder through application, not obscure facts" },
  { who: "Dietitian 1", sub: "a CMU dietitian", heard: "A real plan depends on health, allergies, access, medication", did: "No prescribed fat-loss or muscle-gain plans: everyday decisions and principles" },
  { who: "Two learner tests", sub: "think-aloud on the site", heard: "A tester clicked through without reading; feedback missed their choice", did: "Concept before practice, each step locked, feedback answers the learner's own choice" },
  { who: "Dietitian 2", sub: "a nutrition expert", heard: "Equations and BMI won't help students; eat about every 4 hours", did: "Three parts of energy use, meal timing added, plain definitions with food examples" },
  { who: "Study pilot", sub: "full run before launch", heard: "Hints gave answers away; “I'm not sure” and topic labels invited guessing", did: "Hints point where to look; “not sure” and labels removed; 2 items per lesson" },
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
        <Tile principle="Pretraining: key terms first" evidence={<>Lesson 1&rsquo;s key fact: calories per gram <b>50% → 84%</b></>}>
          <PretrainDemo />
        </Tile>
        <Tile principle="Segmenting: short lessons, practice after" evidence={<><b>160 of 160</b> visits finished Learn first; longer reading → better first try (<b>48% vs 43%</b>)</>}>
          <SegmentDemo />
        </Tile>
        <Tile principle="Multimedia: open baskets of foods" evidence={<>Goal 1 rose <b>53% → 75%</b></>}>
          <BucketDemo />
        </Tile>
        <Tile principle="Contiguity: kcal under each food" evidence={<>In-slide food comparisons: <b>81–84%</b> right on the first try</>}>
          <ContiguityDemo />
        </Tile>
        <Tile principle="Practice + explanatory feedback" evidence={<>First-try accuracy predicts the post-check (<b>ρ = .41</b>), beyond the pre-check</>}>
          <FeedbackDemo />
        </Tile>
        <Tile principle="Personalization + embodiment: Bo" tone="dark" evidence={<>Voice is off by default; learners choose it. <b>16 of 32</b> tried the voice</>}>
          <BoDemo />
        </Tile>
      </div>
    </div>
  );
}

/* ───────────── 9 · Why self-explanation ───────────── */

function S9() {
  const still = useStill();
  const n = useCount(1400, 3.4);
  const lit = still ? 0 : n === 0 ? 0 : ((n - 1) % 4) + 1;
  const cards = [
    { k: "Goal 2", b: "Given a situation that needs steady energy, choose the meal that lasts longer and justify it in one sentence.", tone: { background: IDEA[1].bg, color: IDEA[1].fg } },
    { k: "CTA gap", b: "“I put like proteins into it… those are good, right?” She could choose, not say why.", tone: { background: "#fffaf1", boxShadow: "0 0 0 1px rgba(36,22,15,.06), 0 18px 36px -26px rgba(60,20,10,.5)" } },
    { k: "Version B's prompt", b: "“Which idea does your choice use, and why does it help here?”", tone: { background: "#c8402a", color: "#ffffff" } },
    { k: "Measure", b: "Applied post-check items, such as Q1: the steadiest snack before a 2-hour lab.", tone: { background: "#24160f", color: "#f4ecdd" } },
  ];
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="The A/B test: why this principle" title="Goal, gap, treatment and measure line up" />
      <div className="mt-10 grid grid-cols-[1fr_44px_1fr_44px_1fr_44px_1fr] items-stretch">
        {cards.map((c, i) => (
          <div key={c.k} className="contents">
            <motion.div className="flex h-[270px] flex-col rounded-[26px] p-6" style={c.tone} initial={still ? false : { opacity: 0, y: 26, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: lit === i + 1 && !still ? 1.03 : 1 }} transition={{ opacity: { delay: 0.3 + i * 0.7, duration: 0.5 }, y: { delay: 0.3 + i * 0.7, type: "spring", stiffness: 180, damping: 20 }, scale: { type: "spring", stiffness: 240, damping: 20 } }}>
              <p className="text-[18px] font-semibold opacity-75">{c.k}</p>
              <p className="mt-3 text-[22px] font-semibold leading-snug">{c.b}</p>
            </motion.div>
            {i < 3 && (
              <div className="grid place-items-center">
                <motion.span className="grid h-9 w-9 place-items-center rounded-full bg-tray text-[18px] font-bold text-red shadow-[0_6px_16px_-8px_rgba(60,20,10,.5)]" initial={still ? false : { opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.75 + i * 0.7, type: "spring", stiffness: 320, damping: 16 }}>
                  →
                </motion.span>
              </div>
            )}
          </div>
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
          <p className="mt-1 text-[19px] leading-snug">B gains more than A, most on the applied items, where reasoning matters.</p>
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
            Same lessons, tasks, feedback and expert explanation. <span className="font-semibold text-red-2">B adds: write one sentence before feedback, then tick the key points it made</span>, at 5 of the 10 Try-it tasks, one per lesson.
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

function GoalBars({ pre, post, color, at }: { pre: number; post: number; color: string; at: number }) {
  const run = useOn(at);
  return (
    <div className="mt-2 grid gap-1 text-[13px] font-semibold">
      {[
        ["pre", pre, "rgba(46,27,18,.28)"],
        ["post", post, color],
      ].map(([l, v, c], j) => (
        <div key={l as string} className="grid grid-cols-[34px_1fr] items-center gap-2">
          <span className="opacity-60">{l}</span>
          <span className="h-[10px] overflow-hidden rounded-full bg-white/50">
            <motion.span className="block h-full rounded-full" style={{ background: c as string }} initial={false} animate={{ width: run ? `${v}%` : "0%" }} transition={{ duration: 0.9, delay: j * 0.25, ease: EASE }} />
          </span>
        </div>
      ))}
    </div>
  );
}

const BYGOAL = [
  { n: 1, name: "Know what food provides", pre: 53, post: 75, note: "Where the learning happened." },
  { n: 2, name: "Choose and justify (Q1)", pre: 94, post: 69, note: "Rests on one auto-scored item, and its post version was harder: one item can't show learning either way." },
  { n: 3, name: "Plan eating across a day", pre: 92, post: 97, note: "Already known before the module." },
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
      <div className="mt-6 grid grid-cols-[440px_560px_1fr] gap-8">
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
          </At>
        </div>
        <At at={1.2} className="flex flex-col gap-3">
          <p className="text-[19px] font-bold">Results by goal, all 32 learners</p>
          {BYGOAL.map((g, i) => (
            <At key={g.n} at={1.4 + i * 0.5} x={16} y={0} className="relative overflow-hidden rounded-[22px] px-5 py-4" style={{ background: GOAL_C[i].bg, color: GOAL_C[i].fg }}>
              <div className="flex items-baseline justify-between">
                <span className="text-[17px] font-bold">
                  <span className="mr-2" style={{ color: GOAL_C[i].accent }}>Goal {g.n}</span>
                  {g.name}
                </span>
                <span className="font-giant text-[34px] tabular-nums" style={{ color: GOAL_C[i].accent }}>
                  {g.pre} → {g.post}%
                </span>
              </div>
              <GoalBars pre={g.pre} post={g.post} color={GOAL_C[i].accent} at={1.7 + i * 0.5} />
              <p className="mt-1 text-[16px] font-semibold">{g.note}</p>
            </At>
          ))}
          <At at={3.0} className="px-1 text-[15px] font-semibold leading-snug text-red-2">
            Backward design checking its own test: goal 2 needs more than one auto-scored item.
          </At>
        </At>
        <div>
          <p className="text-[19px] font-bold">Were they really learning?</p>
          <div className="mt-3 grid gap-3">
            <At at={2.0} x={16} y={0} className="card-quiet flex items-center gap-4 rounded-[18px] px-4 py-3">
              <span className="font-giant w-[92px] shrink-0 text-[40px] leading-none text-ink">
                <CountUp to={30} delay={2.1} />
                <span className="text-[20px]"> min</span>
              </span>
              <span className="text-[15px] leading-snug">of active time for a typical learner; no page left in under 3 seconds</span>
            </At>
            <At at={2.5} x={16} y={0} className="card-quiet rounded-[18px] px-4 py-3">
              <div className="flex items-baseline gap-3">
                <span className="font-giant text-[40px] leading-none text-ok">
                  <CountUp to={58} delay={2.6} suffix="%" />
                </span>
                <span className="text-[15px] leading-snug">right on the first try</span>
              </div>
              <div className="relative mt-2 h-[12px] rounded-full bg-ink/10">
                <motion.div className="h-full rounded-full bg-ok" initial={false} animate={{ width: run ? "58%" : "0%" }} transition={{ duration: 0.9, ease: EASE }} />
                <span className="absolute -top-1 bottom-[-4px] w-[3px] rounded bg-ink" style={{ left: "33%" }} />
              </div>
              <p className="mt-1.5 text-[13.5px] leading-snug text-muted">Black tick: about 33% by guessing. Only 1 of 32 learners was at guessing level.</p>
            </At>
            <At at={3.0} x={16} y={0} className="card-quiet rounded-[18px] px-4 py-3">
              <div className="grid grid-cols-16 gap-[4px]" style={{ gridTemplateColumns: "repeat(16, 1fr)" }}>
                {Array.from({ length: 32 }).map((_, k) => (
                  <motion.span key={k} className="aspect-square rounded-full bg-ok" initial={false} animate={{ scale: run ? 1 : 0, opacity: run ? 1 : 0 }} transition={{ delay: run ? 0.4 + k * 0.025 : 0, type: "spring", stiffness: 500, damping: 20 }} />
                ))}
              </div>
              <p className="mt-2 text-[15px] leading-snug">All 32 used optional extras nobody required.</p>
            </At>
            <At at={3.6} x={16} y={0} className="rounded-[18px] bg-night px-4 py-3 text-porcelain">
              <p className="text-[13.5px] font-semibold text-porcelain/60">Strongest evidence</p>
              <p className="mt-1 text-[15.5px] leading-snug">
                First-try accuracy predicts the post-check (<b className="text-[#9fd07a]">ρ = .41</b>), even after the pre-check. Random clicking couldn&rsquo;t produce that.
              </p>
            </At>
          </div>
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
      h: "The gains were in goal 1, mostly facts",
      body: (
        <div className="grid gap-2 text-[17px]">
          {BYGOAL.map((g, i) => (
            <div key={g.n} className="grid grid-cols-[120px_1fr_50px] items-center gap-2">
              <span>Goal {g.n}, pre</span>
              <GrowBar value={g.pre} color={GOAL_C[i].accent} run={r16} delay={i * 0.1} height={14} />
              <b>{g.pre}%</b>
            </div>
          ))}
          <p className="text-[15.5px]">Goals 2 and 3 started high or weren&rsquo;t fully measured, where self-explanation should help most.</p>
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
      <div className="absolute left-[96px] top-[110px]">
        <motion.p className="max-w-[760px] text-[34px] font-bold leading-[1.2]" initial={still ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
          The module worked for both groups; writing an explanation did not add more, <span className="text-[#f1d98f]">yet</span>.
        </motion.p>
        <h2 className="font-giant mt-6 text-[170px]">Thank you</h2>
        <p className="mt-4 max-w-[680px] text-[28px] leading-snug text-[#f4e7d3]/85">Scan to try the module. We&rsquo;re happy to take questions.</p>
        <p className="mt-8 text-[24px] text-[#f4e7d3]/60">Lexuan Pan and Ruilin Wu</p>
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

/* ───────────── 3 · Three learning goals (ABCD) ───────────── */

type KcType = "fact" | "concept" | "principle" | "skill";
const KT: Record<KcType, string> = { fact: "#76645a", concept: "#b86e00", principle: "#4f7a2b", skill: "#8f1d3a" };
const GOAL_C = [
  { bg: "#efe2cb", fg: "#2e1b12", accent: "#c8402a" },
  { bg: "#f1d98f", fg: "#2e1b12", accent: "#8f1d3a" },
  { bg: "#cfd9b6", fg: "#24301a", accent: "#4f7a2b" },
];
const GOAL3 = [
  {
    name: "Know what food provides",
    bloom: "Understand, Apply",
    kcs: [["Energy per gram", "fact"], ["Foods with several roles", "concept"], ["What the body stores", "fact"], ["Same calories, different nutrients", "concept"], ["Fat types", "fact"]] as [string, KcType][],
    lessons: "1, 3, 4",
    items: "Q2, Q3, Q5, Q7, Q8",
    tries: ["Read an energy label", "Pack the buckets", "Size three servings", "Riley's lunch"],
  },
  {
    name: "Choose and justify a meal",
    bloom: "Apply, Evaluate",
    kcs: [["Digestion speed", "principle"], ["Explaining a choice", "skill"]] as [string, KcType][],
    lessons: "2",
    items: "Q1, Q9",
    tries: ["Jamie's exam breakfast", "Which one lasts?"],
  },
  {
    name: "Plan eating across a day",
    bloom: "Apply, Create",
    kcs: [["Spread protein", "principle"], ["Timing for what comes next", "principle"], ["Water through the day", "skill"]] as [string, KcType][],
    lessons: "3, 5",
    items: "Q4, Q6, Q10",
    tries: ["Alex's protein", "Maya's practice day", "Plan Jamie's whole day", "Help Lee"],
  },
];
const ABCD = { a: "#2a6fbf", c: "#7a4fb0", b: "#c8402a", d: "#3f7a2a" };

function Mark({ k, on, children }: { k: keyof typeof ABCD; on: boolean; children: React.ReactNode }) {
  return (
    <motion.span className="rounded-md px-1 [box-decoration-break:clone]" initial={false} animate={{ backgroundColor: on ? `${ABCD[k]}26` : "rgba(0,0,0,0)", boxShadow: on ? `inset 0 -3px 0 ${ABCD[k]}` : "inset 0 0px 0 rgba(0,0,0,0)" }} transition={{ duration: 0.4 }}>
      {children}
    </motion.span>
  );
}

function S3() {
  const n = useCount(1300, 2.6);
  const still = n === 9999;
  const k = still ? 4 : n === 0 ? 0 : ((n - 1) % 7) + 1; // 1 A, 2 C, 3 B, 4 D, hold, then replay
  const show = (x: number) => still || k >= x;
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <p className="text-[21px] font-semibold text-red-2">Learning goals, in ABCD form</p>
      <h2 className="font-display mt-2 text-[44px] font-bold leading-[1.1]">
        By the end of the unit, <Mark k="a" on={show(1)}>college students with no formal nutrition training</Mark> will be able to …
      </h2>
      <div className="mt-7 grid grid-cols-3 gap-5">
        {GOAL3.map((g, i) => (
          <At key={g.name} at={0.4 + i * 0.4} className="flex flex-col">
            <motion.div className="relative flex min-h-[290px] flex-col rounded-[26px] px-6 pb-5 pt-5" style={{ background: GOAL_C[i].bg, color: GOAL_C[i].fg }} whileHover={{ y: -4 }} animate={i === 1 && show(1) ? { boxShadow: "0 0 0 3px #2e1b12, 0 24px 40px -28px rgba(46,27,18,.6)" } : { boxShadow: "0 18px 36px -28px rgba(46,27,18,.5)" }}>
              <div className="flex items-baseline gap-3">
                <span className="font-giant text-[64px] leading-none" style={{ color: GOAL_C[i].accent }}>
                  {i + 1}
                </span>
                <span className="text-[24px] font-bold leading-tight">{g.name}</span>
              </div>
              <p className="mt-3 text-[20.5px] leading-[1.45]">
                {i === 0 && (
                  <>
                    Given a food, a nutrition label or two foods with the same calories, <b>identify</b> what each provides: its nutrient roles, energy at 4 / 4 / 9 kcal per gram, stored vs daily vitamins, and fat type.
                  </>
                )}
                {i === 1 && (
                  <>
                    <Mark k="c" on={show(2)}>Given a situation that needs steady energy, such as a 3-hour class,</Mark> <Mark k="b" on={show(3)}><b>choose</b> the meal that lasts longer and <b>justify</b> it in one sentence</Mark>: <Mark k="d" on={show(4)}>food → nutrient role → effect.</Mark>
                  </>
                )}
                {i === 2 && (
                  <>
                    Given a day&rsquo;s schedule of classes and activity, <b>plan</b> when to eat, how to spread protein and when to drink, so energy supports what comes next.
                  </>
                )}
              </p>
            </motion.div>
            <At at={1.6 + i * 0.25} className="mt-3 grid gap-1.5 px-1 text-[14.5px]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-full bg-night px-2.5 py-0.5 font-semibold text-porcelain">Bloom: {g.bloom}</span>
                <span className="rounded-full bg-ink/[0.07] px-2.5 py-0.5">{g.lessons.length > 1 ? "Lessons" : "Lesson"} {g.lessons}</span>
                <span className="rounded-full bg-ink/[0.07] px-2.5 py-0.5">Items {g.items}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {g.kcs.map(([kc, t]) => (
                  <span key={kc} className="rounded-full bg-tray px-2.5 py-0.5" style={{ boxShadow: `inset 0 0 0 1.5px ${KT[t]}55` }}>
                    {kc} <span className="font-semibold" style={{ color: KT[t] }}>{t}</span>
                  </span>
                ))}
              </div>
            </At>
          </At>
        ))}
      </div>
      <At at={2.4} className="absolute bottom-[86px] left-[80px] right-[80px] flex items-center gap-5 text-[16px]">
        <span className="flex shrink-0 gap-2">
          {(
            [
              ["a", "Audience"],
              ["c", "Condition"],
              ["b", "Behavior"],
              ["d", "Degree"],
            ] as [keyof typeof ABCD, string][]
          ).map(([key, l], j) => (
            <motion.span key={key} className="rounded-full px-3 py-1 font-semibold text-white" style={{ background: ABCD[key] }} animate={{ scale: !still && k === j + 1 ? 1.12 : 1 }}>
              {l}
            </motion.span>
          ))}
        </span>
        <span className="text-muted">
          <b className="text-ink">Degree:</b> correct on the matched post-check items; for Q9, an explanation that names the food, its role and why it helps.
        </span>
      </At>
    </div>
  );
}

/* ───────────── 6 · Backward design: goal 2 end to end ───────────── */

const Q1_OPTS = [
  { id: "soda", l: "A can of cola" },
  { id: "saltines", l: "White crackers" },
  { id: "toast-egg", l: "Whole-grain toast + egg", ok: true },
  { id: "gummies", l: "Sports gummies" },
];

function S6() {
  const pick = useOn(3.4);
  const t = useSeconds({ loop: 9, stillAt: 8 });
  const answer = "Peanut butter adds fat and protein, so the roll digests slower and lasts through class.";
  const typed = answer.slice(0, Math.floor(answer.length * prog(t, 3.6, 7)));
  const cols = [
    { n: 1, h: "Desired results", sub: "What learners can do" },
    { n: 2, h: "Evidence", sub: "How we'll know" },
    { n: 3, h: "Learning plan", sub: "How they'll get there" },
  ];
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Backward design, traced for goal 2" title="We wrote the test before the lesson" size={54} />
      <div className="mt-7 grid grid-cols-[1fr_64px_1fr_64px_1fr] items-stretch">
        {cols.map((c, i) => (
          <div key={c.h} className="contents">
            <At at={0.4 + i * 1.3} y={20} className="flex flex-col">
              <div className="mb-3 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-red text-[17px] font-bold text-white">{c.n}</span>
                <span>
                  <span className="block text-[23px] font-bold leading-tight">{c.h}</span>
                  <span className="block text-[15px] text-muted">{c.sub}</span>
                </span>
              </div>
              <div className="card flex flex-1 flex-col gap-3 rounded-[24px] p-5">
                {i === 0 && (
                  <>
                    <div className="rounded-2xl px-4 py-3" style={{ background: GOAL_C[1].bg }}>
                      <p className="text-[15px] font-bold text-[#8f1d3a]">Goal 2 · Choose and justify a meal</p>
                      <p className="mt-1 text-[18px] leading-snug">Given a situation that needs steady energy, choose the meal that lasts longer and justify it in one sentence.</p>
                    </div>
                    <p className="text-[14px] font-semibold text-muted">Knowledge components</p>
                    {GOAL3[1].kcs.map(([kc, ty]) => (
                      <div key={kc} className="flex items-center justify-between rounded-xl bg-cream-2/70 px-3.5 py-2.5 text-[18px]">
                        {kc}
                        <span className="text-[14px] font-semibold" style={{ color: KT[ty] }}>
                          {ty}
                        </span>
                      </div>
                    ))}
                  </>
                )}
                {i === 1 && (
                  <>
                    <p className="text-[16px] font-bold">Q1 · A 2-hour lab starts in 30 minutes. Which snack gives the steadiest energy?</p>
                    <div className="grid grid-cols-4 gap-1.5">
                      {Q1_OPTS.map((o, j) => (
                        <motion.div key={o.id} className="flex flex-col items-center rounded-xl px-1 py-1.5 text-center" animate={{ backgroundColor: pick && o.ok ? "#e4efd9" : "#f5ecdc", scale: pick && o.ok ? 1.06 : 1, opacity: pick && !o.ok ? 0.5 : 1 }} transition={{ delay: j * 0.05 }}>
                          <img src={`/food/${o.id}.webp`} alt="" className="illus h-12 w-12 object-contain" />
                          <span className="text-[11.5px] font-semibold leading-tight">{o.l}</span>
                        </motion.div>
                      ))}
                    </div>
                    <p className="mt-1 text-[16px] font-bold">Q9 · Riley eats a plain white roll before a 3-hour class. In one sentence, why could peanut butter help?</p>
                    <div className="min-h-[62px] rounded-xl bg-tray px-3 py-2 text-[15px] leading-snug" style={{ boxShadow: "inset 0 0 0 1px rgba(36,22,15,.12)" }}>
                      {typed}
                      <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-[2px] animate-pulse bg-ink" />
                    </div>
                  </>
                )}
                {i === 2 && (
                  <>
                    <div className="flex items-center gap-3 rounded-2xl bg-cream-2/70 p-3">
                      <img src="/food/oatmeal.webp" alt="" className="illus h-14 w-14 object-contain" />
                      <span>
                        <span className="block text-[17px] font-bold">Try-it: Jamie&rsquo;s exam breakfast</span>
                        <span className="block text-[14px] text-muted">Build a breakfast that lasts a 3-hour exam</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl bg-cream-2/70 p-3">
                      <span className="flex">
                        <img src="/food/orange.webp" alt="" className="illus h-12 w-12 object-contain" />
                        <img src="/food/orange-juice.webp" alt="" className="illus -ml-3 h-12 w-12 object-contain" />
                      </span>
                      <span>
                        <span className="block text-[17px] font-bold">Try-it: Which one lasts?</span>
                        <span className="block text-[14px] text-muted">Compare two foods and pick the steadier one</span>
                      </span>
                    </div>
                    <div className="mt-auto rounded-2xl px-4 py-3" style={{ background: GOAL_C[1].bg }}>
                      <p className="text-[14px] font-semibold text-[#8f1d3a]">Taught in</p>
                      <p className="text-[20px] font-bold">Lesson 2 · What makes a meal last</p>
                    </div>
                  </>
                )}
              </div>
            </At>
            {i < 2 && (
              <div className="grid place-items-center">
                <motion.svg width="52" height="30" viewBox="0 0 52 30" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 + i * 1.3 }}>
                  <path d="M2 15 H44 M34 5 L46 15 L34 25" stroke="#c8402a" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              </div>
            )}
          </div>
        ))}
      </div>
      <At at={4.4} className="absolute bottom-[86px] left-[80px] right-[80px] flex items-center justify-between text-[17px]">
        <span className="flex items-center gap-2 font-semibold">
          {["3 goals", "10 KCs", "10 test items", "10 Try-it tasks", "5 lessons"].map((x, j) => (
            <span key={x} className="flex items-center gap-2">
              <span className="rounded-full bg-ink/[0.07] px-3 py-1">{x}</span>
              {j < 4 && <span className="text-muted">→</span>}
            </span>
          ))}
        </span>
        <span className="text-[15px] text-muted">Wiggins &amp; McTighe, Understanding by Design, 2005</span>
      </At>
    </div>
  );
}

/* ───────────── 7 · The module: five lessons ───────────── */

const LESSON_ART = [["milk"], ["oatmeal"], ["salmon", "orange"], ["almonds", "chocolate"], ["sandwich"]];
const LESSON_GOALS = [[1], [2], [1, 3], [1], [3]];
const LOOP = ["Learn slides", "Try-it practice, 2 tries", "Feedback that explains why"];

function SModule() {
  const n = useCount(900, 2.2);
  const still = n === 9999;
  const lesson = still ? -1 : Math.floor(Math.max(0, n - 1) / 3) % 5;
  const stepI = still ? -1 : Math.max(0, n - 1) % 3;
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="The module" title="One 30-minute unit, five lessons, three goals" size={54} />
      <div className="mt-8 grid grid-cols-5 gap-4">
        {IDEA.map((s, i) => (
          <motion.div key={s.n} className="relative flex h-[430px] flex-col overflow-hidden rounded-[26px] px-5 pb-5 pt-5" style={{ background: s.bg, color: s.fg }} initial={{ y: 60, opacity: 0 }} animate={{ y: lesson === i ? -10 : 0, opacity: 1, boxShadow: lesson === i ? "0 26px 44px -26px rgba(46,27,18,.7)" : "0 14px 30px -26px rgba(46,27,18,.5)" }} transition={{ y: { type: "spring", stiffness: 200, damping: 20, delay: lesson === -1 ? 0.2 + i * 0.12 : 0 }, opacity: { delay: 0.2 + i * 0.12 } }}>
            <div className="grain absolute inset-0 opacity-40" />
            <p className="relative text-[15px] font-semibold" style={{ color: s.accent }}>
              Lesson {s.n}
            </p>
            <p className="relative mt-1 text-[25px] font-bold leading-[1.1]">{s.title}</p>
            <div className="relative mt-2 flex flex-1 items-center justify-center">
              {LESSON_ART[i].map((a, j) => (
                <motion.img key={a} src={`/food/${a}.webp`} alt="" className="illus h-[120px] w-[120px] object-contain" style={{ marginLeft: j ? -24 : 0 }} animate={{ y: lesson === i ? [0, -8, 0] : 0, rotate: lesson === i ? [0, -4, 0] : 0 }} transition={{ duration: 1.2, repeat: lesson === i ? Infinity : 0 }} />
              ))}
            </div>
            <div className="relative flex flex-wrap gap-1.5">
              {LESSON_GOALS[i].map((g) => (
                <span key={g} className="rounded-full px-2.5 py-1 text-[14px] font-bold" style={{ background: GOAL_C[g - 1].bg, color: GOAL_C[g - 1].fg, boxShadow: "inset 0 0 0 1.5px rgba(46,27,18,.25)" }}>
                  Goal {g}
                </span>
              ))}
            </div>
            <div className="relative mt-3 flex gap-1">
              {LOOP.map((l, j) => (
                <motion.span key={l} className="h-1.5 flex-1 rounded-full" animate={{ backgroundColor: lesson === i && stepI >= j ? s.accent : "rgba(46,27,18,.15)" }} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <At at={1.4} className="mt-8 flex items-center gap-4">
        <span className="text-[18px] font-semibold text-muted">Every lesson runs the same loop</span>
        {LOOP.map((l, j) => (
          <span key={l} className="flex items-center gap-4">
            <motion.span className="rounded-full px-5 py-2 text-[19px] font-semibold" animate={{ backgroundColor: stepI === j ? "#24160f" : "rgba(36,22,15,0.07)", color: stepI === j ? "#f4ecdd" : "#24160f", scale: stepI === j ? 1.06 : 1 }}>
              {l}
            </motion.span>
            {j < 2 && <span className="text-[22px] text-muted">→</span>}
          </span>
        ))}
        <motion.span className="text-[24px] text-red" animate={{ rotate: still ? 0 : 360 }} transition={{ duration: 2.7, repeat: Infinity, ease: "linear" }}>
          ↻
        </motion.span>
      </At>
    </div>
  );
}

/* ───────────── 12 · Study flow ───────────── */


function Boxes({ n, on, color, delay = 0 }: { n: number; on: boolean; color: string; delay?: number }) {
  return (
    <div className="flex gap-[5px]">
      {Array.from({ length: n }).map((_, i) => (
        <motion.span key={i} className="h-[14px] w-[14px] rounded-[4px]" initial={false} animate={{ backgroundColor: on ? color : "rgba(36,22,15,0.12)", scale: on ? 1 : 0.85 }} transition={{ delay: on ? delay + i * 0.06 : 0, type: "spring", stiffness: 400, damping: 20 }} />
      ))}
    </div>
  );
}

function SFlow() {
  const n = useCount(1500, 0.8);
  const still = n === 9999;
  const at = still ? 5 : n === 0 ? -1 : (n - 1) % 7; // 0..4 steps, 5..6 hold
  const done = (i: number) => still || at >= i;
  const cur = (i: number) => !still && at === i;
  const pos = [10, 28, 50, 72, 90];
  const lift = (i: number) => ({ y: cur(i) ? -8 : 0, boxShadow: cur(i) ? "0 0 0 3px #c8402a, 0 26px 40px -26px rgba(60,20,10,.6)" : "0 0 0 1px rgba(36,22,15,.06), 0 18px 36px -28px rgba(60,20,10,.45)" });
  const card = "relative flex flex-col rounded-[24px] bg-[#fffaf1] px-5 py-5";
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Study flow" title="Every learner followed the same path, online, in about 45 minutes" size={50} />
      <div className="mt-12 grid h-[300px] grid-cols-[1fr_1fr_1.9fr_1fr_1fr] items-stretch gap-4">
        <motion.div className={card} animate={lift(0)}>
          <p className="text-[15px] font-semibold text-muted">Step 1</p>
          <p className="text-[27px] font-bold">Consent</p>
          <p className="text-[16px] text-muted">and two background questions</p>
          <div className="mt-auto grid gap-2 pt-4">
            {["I agree to take part", "Nutrition background", "Education"].map((l, j) => (
              <span key={l} className="flex items-center gap-2 text-[14px]">
                <motion.span className="grid h-5 w-5 place-items-center rounded-md text-[12px] font-bold text-white" initial={false} animate={{ backgroundColor: done(0) ? "#4f7a2b" : "rgba(36,22,15,0.14)" }} transition={{ delay: done(0) ? j * 0.2 : 0 }}>
                  ✓
                </motion.span>
                {l}
              </span>
            ))}
          </div>
        </motion.div>
        <motion.div className={card} animate={lift(1)}>
          <p className="text-[15px] font-semibold text-muted">Step 2</p>
          <p className="text-[27px] font-bold">Pre-check</p>
          <p className="text-[16px] text-muted">10 items</p>
          <div className="mt-auto pt-4">
            <Boxes n={10} on={done(1)} color="#24160f" />
          </div>
        </motion.div>
        <motion.div className={`${card} bg-night text-porcelain`} style={{ background: "#24160f" }} animate={lift(2)}>
          <p className="text-[15px] font-semibold text-porcelain/60">Step 3 · about 30 minutes</p>
          <p className="text-[27px] font-bold">Module, version A or B</p>
          <div className="mt-6 grid gap-4">
            {(
              [
                ["A · read", A_C, ["answer", "feedback", "key points"]],
                ["B · write", B_C, ["answer", "write why", "feedback", "tick points"]],
              ] as [string, string, string[]][]
            ).map(([l, c, st], r) => (
              <div key={l} className="flex items-center gap-2">
                <span className="w-[92px] shrink-0 rounded-full px-2.5 py-1.5 text-center text-[15px] font-bold text-white" style={{ background: c }}>
                  {l}
                </span>
                {st.map((x, j) => (
                  <motion.span key={x} className="whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[14.5px] font-semibold" initial={false} animate={{ backgroundColor: done(2) ? (x === "write why" || x === "tick points" ? c : "rgba(255,255,255,0.14)") : "rgba(255,255,255,0.06)", opacity: done(2) ? 1 : 0.5 }} transition={{ delay: done(2) ? 0.15 + j * 0.18 + r * 0.1 : 0 }}>
                    {x}
                  </motion.span>
                ))}
              </div>
            ))}
          </div>
          <p className="mt-auto pt-3 text-[13.5px] text-porcelain/60">Same lessons and feedback; B adds the writing step at 5 of the 10 Try-it tasks.</p>
        </motion.div>
        <motion.div className={card} animate={lift(3)}>
          <p className="text-[15px] font-semibold text-muted">Step 4</p>
          <p className="text-[27px] font-bold">Post-check</p>
          <p className="text-[16px] text-muted">10 matched items</p>
          <div className="mt-auto pt-4">
            <Boxes n={10} on={done(3)} color="#c8402a" />
          </div>
        </motion.div>
        <motion.div className={card} animate={lift(4)}>
          <p className="text-[15px] font-semibold text-muted">Step 5</p>
          <p className="text-[27px] font-bold">Survey</p>
          <p className="text-[16px] text-muted">6 ratings and a comment</p>
          <div className="mt-auto flex gap-1 pt-4 text-[20px]">
            {Array.from({ length: 5 }).map((_, j) => (
              <motion.span key={j} initial={false} animate={{ color: done(4) && j < 4 ? "#e9b949" : "rgba(36,22,15,0.18)", scale: done(4) && j < 4 ? [1, 1.3, 1] : 1 }} transition={{ delay: done(4) ? j * 0.12 : 0, duration: 0.4 }}>
                ★
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
      <div className="relative mx-[2%] mt-10 h-[10px] rounded-full bg-ink/10">
        <motion.div className="absolute inset-y-0 left-0 rounded-full bg-red" initial={false} animate={{ width: `${at < 0 ? 0 : pos[Math.min(4, at)]}%` }} transition={{ duration: 0.9, ease: EASE }} />
        <motion.img src="/art/p-riley.webp" alt="" className="illus absolute top-1/2 h-[46px] w-[46px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream-2 object-cover object-top ring-4 ring-white" initial={false} animate={{ left: `${at < 0 ? 0 : pos[Math.min(4, at)]}%` }} transition={{ duration: 0.9, ease: EASE }} />
      </div>
      <At at={1.0} className="mt-10 grid grid-cols-[1fr_1fr_1.9fr_1fr_1fr] gap-4 text-[16px] leading-snug">
        <span />
        <div className="col-span-1 col-start-2 rounded-[18px] bg-ink/[0.06] px-4 py-3">
          <b>Measure:</b> pre → post gain on the 9 auto-scored items, split into factual and applied
        </div>
        <div className="rounded-[18px] bg-ink/[0.06] px-4 py-3">
          <b>Measure:</b> process logs, every click, try and minute
        </div>
        <div className="rounded-[18px] bg-ink/[0.06] px-4 py-3">
          <b>Same items</b>, matched forms
        </div>
        <div className="rounded-[18px] bg-ink/[0.06] px-4 py-3">
          <b>Measure:</b> 6 experience ratings
        </div>
      </At>
    </div>
  );
}

/* ───────────── 13 · Participants ───────────── */

function HBar({ parts, at, total }: { parts: { n: number; c: string; l: string; hollow?: boolean }[]; at: number; total: number }) {
  const on = useOn(at);
  return (
    <div className="flex h-[34px] gap-[3px]" style={{ width: `${(parts.reduce((a, p) => a + p.n, 0) / total) * 100}%` }}>
      {parts.map((p, i) => (
        <motion.span key={p.l} className="grid place-items-center overflow-hidden rounded-[7px] text-[14px] font-bold" style={p.hollow ? { boxShadow: `inset 0 0 0 2px ${p.c}`, color: p.c } : { background: p.c, color: "#fff" }} initial={false} animate={{ flexGrow: on ? p.n : 0.001, opacity: on ? 1 : 0 }} transition={{ delay: i * 0.12, duration: 0.7, ease: EASE }}>
          {p.n > 0 ? p.n : ""}
        </motion.span>
      ))}
    </div>
  );
}
const BG_C = ["#a58a7c", "#7a5e52", "#4f7a2b"];
const ED_C = ["#8f1d3a", "#3b1f14", "#a58a7c"];

function DotGrid({ filled, color, next }: { filled: number; color: string; next: boolean }) {
  return (
    <div className="grid grid-cols-4 gap-[7px]">
      {Array.from({ length: 16 }).map((_, i) => (
        <motion.span key={i} className="aspect-square rounded-full" initial={false} animate={{ backgroundColor: i < filled ? color : "rgba(36,22,15,0.10)", scale: i < filled ? 1 : next && i === filled ? 0.95 : 0.7, boxShadow: next && i === filled ? `0 0 0 3px ${color}` : "0 0 0 0px rgba(0,0,0,0)" }} transition={{ type: "spring", stiffness: 520, damping: 22 }} />
      ))}
    </div>
  );
}

/* who went where: a coin decides ties, the smaller group wins otherwise */
const COIN = [1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0]; // 1 = A
const SIDES = Array.from({ length: 32 }, (_, k) => (k % 2 === 0 ? COIN[k / 2] : 1 - COIN[(k - 1) / 2]));

function Assign() {
  const n = useCount(420, 0.8);
  const still = n === 9999;
  const k = still ? 32 : Math.min(32, Math.max(0, n - 1) % 42); // place 32, hold, restart
  const a = SIDES.slice(0, k).filter((x) => x === 1).length;
  const b = k - a;
  const tie = k < 32 && a === b;
  const nextTo = k >= 32 ? null : SIDES[k] === 1 ? "A" : "B";
  return (
    <div className="card flex h-full flex-col rounded-[26px] p-6">
      <p className="text-[20px] font-bold leading-tight">Randomly assigned on arrival, kept balanced between versions</p>
      <div className="relative mt-5 grid grid-cols-2 gap-4">
        {(
          [
            ["A", A_C, a],
            ["B", B_C, b],
          ] as [string, string, number][]
        ).map(([v, c, f]) => (
          <div key={v} className="relative rounded-2xl bg-cream-2/60 p-4">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-[16px] font-bold" style={{ color: c }}>
                Version {v}
              </span>
              <span className="font-giant text-[34px] tabular-nums leading-none" style={{ color: c }}>
                {f}
              </span>
            </div>
            <DotGrid filled={f} color={c} next={nextTo === v} />
          </div>
        ))}
        <motion.div className="absolute left-1/2 top-[-18px] flex -translate-x-1/2 items-center gap-2 rounded-full bg-night px-3 py-1 text-[13px] font-bold text-porcelain" initial={false} animate={{ opacity: tie ? 1 : 0, y: tie ? 0 : 6 }} transition={{ duration: 0.18 }}>
          <motion.span className="grid h-5 w-5 place-items-center rounded-full bg-[#e9b949] text-[11px] text-night" animate={{ rotateY: tie ? [0, 540] : 0 }} transition={{ duration: 0.4 }}>
            {nextTo ?? ""}
          </motion.span>
          tie: coin flip
        </motion.div>
      </div>
      <div className="mt-4 grid gap-1.5 text-[14.5px] leading-snug text-muted">
        <p>We sent out one link and couldn&rsquo;t control when anyone clicked.</p>
        <p>
          Each new learner goes to the version with fewer people <span className="text-ink">(ring)</span>; a coin flip breaks ties.
        </p>
      </div>
    </div>
  );
}

function SPeople() {
  const rows = [
    { l: "Started → finished", a: [{ n: 16, c: A_C, l: "finished" }], b: [{ n: 16, c: B_C, l: "finished" }, { n: 5, c: B_C, l: "left", hollow: true }], note: ["16 → 16", "21 → 16 (4 left during lessons, 1 before the pre-check)"], total: 21 },
    { l: "Nutrition background", a: [{ n: 2, c: BG_C[0], l: "none" }, { n: 12, c: BG_C[1], l: "informal" }, { n: 2, c: BG_C[2], l: "a course" }], b: [{ n: 2, c: BG_C[0], l: "none" }, { n: 12, c: BG_C[1], l: "informal" }, { n: 2, c: BG_C[2], l: "a course" }], note: ["none 2 · informal 12 · course 2", "the same"], total: 16 },
    { l: "Education", a: [{ n: 7, c: ED_C[0], l: "undergrad" }, { n: 8, c: ED_C[1], l: "graduate" }, { n: 1, c: ED_C[2], l: "other" }], b: [{ n: 11, c: ED_C[0], l: "undergrad" }, { n: 5, c: ED_C[1], l: "graduate" }], note: ["undergrad 7 · grad 8 · other 1", "undergrad 11 · grad 5"], total: 16 },
  ];
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Participants" title="The two groups started out alike" size={54} />
      <div className="mt-7 grid grid-cols-[400px_1fr] gap-10">
        <At at={0.3}>
          <Assign />
        </At>
        <div>
          <div className="grid grid-cols-[210px_1fr_1fr] gap-x-6 border-b border-line pb-2 text-[18px] font-bold">
            <span />
            <span style={{ color: A_C }}>A · read</span>
            <span style={{ color: B_C }}>B · self-explain</span>
          </div>
          {rows.map((r, i) => (
            <At key={r.l} at={0.8 + i * 0.5} x={-14} y={0} className="grid grid-cols-[210px_1fr_1fr] items-center gap-x-6 border-b border-line/70 py-4">
              <span className="text-[19px] font-semibold">{r.l}</span>
              <div>
                <HBar parts={r.a} at={1.0 + i * 0.5} total={r.total} />
                <p className="mt-1 text-[14px] text-muted">{r.note[0]}</p>
              </div>
              <div>
                <HBar parts={r.b} at={1.1 + i * 0.5} total={r.total} />
                <p className="mt-1 text-[14px] text-muted">{r.note[1]}</p>
              </div>
            </At>
          ))}
        </div>
      </div>
      <At at={3.2} className="absolute bottom-[86px] left-[80px] right-[80px] text-[16px] text-muted">
        Close to our target learners: college students without formal nutrition training; ours skew a little older (13 of 32 graduate students).
      </At>
    </div>
  );
}

/* ───────────── 14 · Results: per-learner pre/post ───────────── */

const IND = {
  A: [[5, 7], [6, 9], [8, 8], [8, 8], [6, 6], [6, 7], [6, 7], [9, 9], [5, 8], [7, 8], [6, 7], [6, 4], [7, 9], [7, 9], [5, 5], [7, 8]],
  B: [[6, 6], [7, 8], [5, 7], [8, 9], [6, 8], [7, 7], [6, 5], [5, 8], [7, 7], [7, 6], [7, 6], [4, 9], [8, 8], [5, 8], [4, 7], [7, 7]],
};

function SlopePanel({ g, at, color, mean, label, hl }: { g: "A" | "B"; at: number; color: string; mean: [number, number]; label: string; hl?: number }) {
  const run = useOn(at);
  const W = 380;
  const H = 400;
  const x0 = 70;
  const x1 = 310;
  const y = (p: number) => 20 + (1 - (p - 40) / 60) * (H - 70);
  const seen: Record<string, number> = {};
  const lines = IND[g].map(([a, b]) => {
    const key = `${a}-${b}`;
    seen[key] = (seen[key] ?? 0) + 1;
    const j = (seen[key] - 1) * 3.2 - (seen[key] > 1 ? 1.6 : 0);
    return { a: (a / 9) * 100, b: (b / 9) * 100, j, up: b > a, down: b < a };
  });
  return (
    <div>
      <p className="text-center text-[21px] font-bold" style={{ color }}>
        {label}
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        {[40, 60, 80, 100].map((p) => (
          <g key={p}>
            <line x1={44} x2={W - 30} y1={y(p)} y2={y(p)} stroke="#e2d3b9" />
            <text x={38} y={y(p) + 5} textAnchor="end" fontSize="14" fill="#76645a">
              {p}%
            </text>
          </g>
        ))}
        {lines.map((l, i) => (
          <motion.line key={i} x1={x0} x2={x1} y1={y(l.a) + l.j} stroke={color} strokeWidth={hl === i ? 5 : l.down ? 2 : 1.7} strokeDasharray={l.down ? "5 4" : undefined} initial={false} animate={{ y2: run ? y(l.b) + l.j : y(l.a) + l.j, opacity: run ? (hl === undefined ? 0.36 : hl === i ? 1 : 0.18) : 0 }} transition={{ duration: 0.9, delay: run ? i * 0.04 : 0, ease: EASE }} />
        ))}
        {lines.map((l, i) => (
          <motion.circle key={`d${i}`} cx={x1} r={3.4} fill={color} initial={false} animate={{ cy: run ? y(l.b) + l.j : y(l.a) + l.j, opacity: run ? 0.5 : 0 }} transition={{ duration: 0.9, delay: run ? i * 0.04 : 0, ease: EASE }} />
        ))}
        <motion.line x1={x0} x2={x1} y1={y(mean[0])} initial={false} animate={{ y2: run ? y(mean[1]) : y(mean[0]), opacity: run ? 1 : 0 }} transition={{ duration: 1, delay: run ? 0.9 : 0, ease: EASE }} stroke={color} strokeWidth={7} strokeLinecap="round" />
        <motion.g initial={false} animate={{ opacity: run ? 1 : 0 }} transition={{ delay: run ? 1.7 : 0 }}>
          <circle cx={x0} cy={y(mean[0])} r={8} fill={color} stroke="#f4ecdd" strokeWidth={3} />
          <circle cx={x1} cy={y(mean[1])} r={8} fill={color} stroke="#f4ecdd" strokeWidth={3} />
          <text x={x0 - 14} y={y(mean[0]) + 6} textAnchor="end" fontSize="21" fontWeight="800" fill={color}>
            {mean[0]}%
          </text>
          <text x={x1 + 14} y={y(mean[1]) + 6} fontSize="21" fontWeight="800" fill={color}>
            {mean[1]}%
          </text>
        </motion.g>
        <text x={x0} y={H - 14} textAnchor="middle" fontSize="16" fill="#76645a">
          pre-check
        </text>
        <text x={x1} y={H - 14} textAnchor="middle" fontSize="16" fill="#76645a">
          post-check
        </text>
      </svg>
    </div>
  );
}

function SResults() {
  return (
    <div className={`relative h-full w-full ${pad} pt-[52px]`}>
      <Head k="Results, 32 finishers" title="Both groups improved significantly. Writing did not add more." size={48} />
      <div className="mt-4 grid grid-cols-[1fr_1fr_430px] gap-8">
        {(
          [
            ["A", A_C, [72, 83], "A · read the expert", "72% → 83%", "+10 pts, ", "p = .011"],
            ["B", B_C, [69, 81], "B · write, then compare", "69% → 81%", "+12 pts, ", "p = .030"],
          ] as ["A" | "B", string, [number, number], string, string, string, string][]
        ).map(([g, c, m, l, a, b, pv], i) => (
          <At key={g} at={0.3 + i * 0.4}>
            <SlopePanel g={g} at={0.6 + i * 0.5} color={c} mean={m} label={l} />
            <p className="font-giant text-center text-[46px]" style={{ color: c }}>
              {a}
            </p>
            <p className="text-center text-[20px] font-bold">
              {b}
              <span className="rounded-full bg-ok-tint px-2 py-0.5 text-ok">{pv}</span>
            </p>
          </At>
        ))}
        <div className="grid content-start gap-3 pt-2">
          <At at={2.6} x={20} y={0} className="rounded-[22px] bg-night px-5 py-4 text-porcelain">
            <p className="text-[15px] font-semibold text-porcelain/60">All 32 learners</p>
            <p className="font-giant text-[38px]">70% → 82%</p>
            <p className="text-[17px]">
              +11 pts, <span className="font-bold text-[#9fd07a]">p &lt; .001</span>
            </p>
          </At>
          <At at={3.4} x={20} y={0} className="card rounded-[22px] px-5 py-4">
            <p className="text-[15px] font-semibold text-muted">A vs B</p>
            <p className="text-[26px] font-bold">No difference, p = .82</p>
            <p className="text-[16px] leading-snug">B − A = +1.4 pts, 95% CI −11 to +14</p>
          </At>
          <At at={4.2} x={20} y={0} className="card rounded-[22px] px-5 py-4">
            <p className="text-[15px] font-semibold text-muted">Groups started equal</p>
            <p className="text-[26px] font-bold">72% vs 69%, p = .47</p>
          </At>
          <At at={5.0} className="grid gap-2 px-1 text-[15px] leading-snug text-muted">
            <p>
              <b className="text-ink">Robust:</b> removing 6 sessions (under 10 minutes active, pre-check answers under 5 seconds, or a break over 4 hours) leaves the conclusion the same: learners improved (73% → 84%, <span className="font-semibold text-ok">p &lt; .001</span>), and the versions didn&rsquo;t differ (p = .35).
            </p>
            <p>Ratings 4.4–4.6 of 5 in both versions. &ldquo;Very well structured and clear instructions.&rdquo;</p>
          </At>
          <p className="px-1 text-[13.5px] leading-snug text-muted">Thin lines: one learner each, 9 auto-scored items; dashed lines went down. Thick line: group mean.</p>
        </div>
      </div>
    </div>
  );
}

/* ───────────── backups ───────────── */

function SBackupGrid() {
  const cols = ["Goal", "KCs (KLI type)", "Test items", "Try-it tasks", "Lessons"];
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Backup" title="Goal → KCs → items → practice → lessons" size={48} />
      <div className="mt-6 grid grid-cols-[260px_1fr_170px_1fr_120px] gap-x-4 gap-y-3">
        {cols.map((c) => (
          <span key={c} className="text-[15px] font-semibold text-muted">
            {c}
          </span>
        ))}
        {GOAL3.map((g, i) => (
          <div key={g.name} className="contents">
            <div className="rounded-2xl px-4 py-3" style={{ background: GOAL_C[i].bg, color: GOAL_C[i].fg }}>
              <p className="text-[15px] font-bold" style={{ color: GOAL_C[i].accent }}>
                Goal {i + 1}
              </p>
              <p className="text-[19px] font-bold leading-tight">{g.name}</p>
              <p className="mt-1 text-[13px]">Bloom: {g.bloom}</p>
            </div>
            <div className="card-quiet flex flex-wrap content-center gap-1.5 rounded-2xl p-3">
              {g.kcs.map(([kc, t]) => (
                <span key={kc} className="rounded-full bg-tray px-2.5 py-0.5 text-[15px]">
                  {kc} <span style={{ color: KT[t] }} className="font-semibold">{t}</span>
                </span>
              ))}
            </div>
            <div className="card-quiet grid place-items-center rounded-2xl p-3 text-[17px] font-semibold">{g.items}</div>
            <div className="card-quiet grid content-center rounded-2xl p-3 text-[15px] leading-snug">{g.tries.join(" · ")}</div>
            <div className="card-quiet grid place-items-center rounded-2xl p-3 text-[17px] font-semibold">{g.lessons}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SBackupCI() {
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Backup" title="Did writing help? B − A, difference in gain" size={48} />
      <div className="card mt-8 max-w-[1100px] rounded-[26px] px-8 py-6">
        <p className="text-[17px] text-muted">All 32 learners, and again without 6 sessions. 95% confidence intervals; a bar that crosses zero means no reliable difference.</p>
        <p className="mt-2 rounded-xl bg-cream-2/70 px-4 py-2 text-[16px] leading-snug">
          <b>&ldquo;26, cleaned&rdquo;</b> removes 6 sessions: under 10 minutes active, pre-check answers under 5 seconds, or a break over 4 hours.
        </p>
        <div className="mt-5">
          <Forest
            at={0.4}
            min={-40}
            max={30}
            step={10}
            rows={[
              { label: "Factual", sub: "all 32", est: -4.2, lo: -35.2, hi: 26.8, color: "#76645a" },
              { label: "Factual", sub: "26, cleaned", est: -10.3, lo: -38.0, hi: 17.5, color: "#a58a7c" },
              { label: "Applied", sub: "all 32", est: 4.2, lo: -9.3, hi: 17.7, color: B_C, gapBefore: true },
              { label: "Applied", sub: "26, cleaned", est: -2.6, lo: -15.4, hi: 10.3, color: "#e08a76" },
            ]}
          />
        </div>
        <p className="mt-5 text-[18px] leading-snug">Applied: B +4.2 pts over A (p = .53), the predicted direction; it turns to −2.6 without the flagged sessions.</p>
      </div>
    </div>
  );
}

function SBackupOutlier() {
  return (
    <div className={`relative h-full w-full ${pad}`}>
      <Head k="Backup" title="One B learner went from 4 to 9 of 9" size={48} />
      <div className="mt-8 grid grid-cols-[520px_1fr] gap-12">
        <SlopePanel g="B" at={0.3} color={B_C} mean={[69, 81]} label="B · write, then compare" hl={11} />
        <div className="grid content-start gap-4 pt-10 text-[22px] leading-snug">
          <p className="card rounded-[22px] px-6 py-5">
            The steepest line: <b>4 → 9 of 9</b>, over a session that lasted about <b>39 hours</b>.
          </p>
          <p className="card rounded-[22px] px-6 py-5">
            Without this learner, B gains <b>+9 pts</b>, p = .054. A non-parametric test gives p = .053.
          </p>
          <p className="text-[18px] text-muted">B still gains without them, just short of significance. Either way, B did not improve more than A.</p>
        </div>
      </div>
    </div>
  );
}

export const SLIDE_VIEWS: ((p: SlideProps) => React.ReactNode)[] = [
  S1, S2, S3, S4, S5, S6, SModule, S8, S7, S9, S10, SFlow, SPeople, SResults, S13, S14, S15,
  SBackupGrid, SBackupCI, SBackupOutlier,
];

export function SlideView({ index, ...p }: SlideProps & { index: number }) {
  const V = SLIDE_VIEWS[index];
  return <V {...p} />;
}

