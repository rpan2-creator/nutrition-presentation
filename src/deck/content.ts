/*
  The deck, slide by slide: what each slide is called, how long it gets, who
  speaks, how many click-reveals it has, and the script shown in presenter view.
  Scripts follow the outline doc; numbers are the Dec 2 export (32 finishers).
*/

export type Who = "R" | "L" | "R+L";
export interface SlideMeta {
  id: string;
  title: string;
  seconds: number;
  who: Who;
  /** number of states the slide steps through (1 = no reveals) */
  steps: number;
  script: string;
  /** what to do on screen, for demo slides */
  demo?: string[];
  /** short cue per step, shown in presenter view */
  cues?: string[];
}

export const SPEAKERS: Record<Who, string> = { R: "Ruilin", L: "Lexuan", "R+L": "Ruilin + Lexuan" };

export const SLIDES: SlideMeta[] = [
  {
    id: "title",
    title: "What's in your bowl?",
    seconds: 10,
    who: "R",
    steps: 1,
    script:
      "Hi, we're Ruilin and Lexuan. This is “What's in your bowl?”, a 30-minute nutrition module for college students, and an A/B test of self-explanation.",
  },
  {
    id: "problem",
    title: "The problem and our learners",
    seconds: 20,
    who: "R",
    steps: 3,
    cues: ["The gap", "Who our learners are", "Five big ideas"],
    script:
      "College is the first time most students decide what, when and how much to eat. They know facts like “protein builds muscle”, but struggle to use them at a real meal. Our learners are CMU undergraduate and graduate students with no formal nutrition training.",
  },
  {
    id: "cta",
    title: "What the CTA showed us",
    seconds: 40,
    who: "R",
    steps: 4,
    cues: ["Novice vs expert", "Food energy → big idea 1", "Portions → big idea 4", "Justify → version B"],
    script:
      "We ran think-alouds with a novice and an expert. Both could name protein foods. The novice asked “What is food energy anyway?”, changed foods but never portions, and justified choices with “those are good, right?” The expert started from the goal and explained why each food helped. Because our CTA showed justification was the gap, we made it the one thing version B practices.",
  },
  {
    id: "backward",
    title: "Built backward",
    seconds: 25,
    who: "R",
    steps: 2,
    cues: ["Goal → items → Try-it → lessons", "Light up idea 5 (or click any column)"],
    script:
      "For each big idea we wrote a measurable goal, then the test items that show it, then the practice, and only then the lessons. “Plan when to eat around your day” is tested by items 6 and 10, practiced in Jamie's day, and taught on the timing slides. Every idea is tested twice.",
  },
  {
    id: "iteration",
    title: "Five rounds of iteration",
    seconds: 25,
    who: "R",
    steps: 5,
    cues: ["CTA", "Dietitian 1", "Two learner tests", "Dietitian 2", "Pilot"],
    script:
      "A dietitian told us not to prescribe meal plans, so we taught principles. Two learner tests made us teach before practice and lock lessons. A second dietitian replaced energy equations with three simple parts of energy use and added meal timing. Our pilot removed hints that gave answers away.",
  },
  {
    id: "ux",
    title: "Why the module looks and works this way",
    seconds: 35,
    who: "R",
    steps: 1,
    demo: ["Drag “Meal” from the tray to about 12:30.", "Point at the energy line and Jamie's face as they change.", "If it gets messy: “Reset demo” (top right of the demo)."],
    script:
      "Every interaction has a reason. Learn opens before Try-it, because a tester clicked straight through. Practice is hands-on, because the dietitian said to teach visual estimation, not calorie math. Jamie's day is free to drag, because fixed time slots gave the answer away. Watch: I add lunch, and Jamie's energy line and face change right away. Bo, our guide, points and talks; voice stays off until you choose, and half our learners turned it on.",
  },
  {
    id: "slowdowns",
    title: "Where learners slowed down",
    seconds: 30,
    who: "R",
    steps: 3,
    cues: ["Lesson time by big idea", "Try-it first-try accuracy", "The two hot spots"],
    script:
      "The logs show where learners slowed down. Part 1 took longest, 3.7 minutes of lesson slides against about 2 to 2.6 for the others, and its pantry sort was the hardest task: only 3% placed every food right on the first try, and four of the five people who quit left during the lessons. Jamie's whole day was the other hot spot, with 12% right first time and the most long pauses. Those are the multi-role and whole-day skills our CTA flagged.",
  },
  {
    id: "ab",
    title: "Treatment vs control",
    seconds: 50,
    who: "L",
    steps: 1,
    demo: [
      "Build the same plate in A and B: oatmeal + milk + banana.",
      "A: press Check — feedback right away.",
      "B: press Check — it asks for one sentence first. Type “oatmeal is fuel, milk slows it down”, submit.",
      "B: point at the key-point check and “None of these”.",
      "“Reset demo” above each pane if needed.",
    ],
    script:
      "Everything is identical except one step at the five Try-it tasks. In A, the control, the learner answers and gets feedback: a hint after a first miss, then the answer and why. In B, before feedback, the learner writes one sentence: “Which idea does your choice use, and why does it help here?” After feedback, they tick which key points their sentence made. That is self-explanation with comparison to an expert, after Chi.",
  },
  {
    id: "why",
    title: "Why this principle, here",
    seconds: 15,
    who: "L",
    steps: 3,
    cues: ["CTA gap", "B's prompt", "Measured by item 9"],
    script:
      "Our CTA's gap was justification, and self-explanation targets exactly that kind of sense-making. Lessons and practice are shared, so any difference comes from writing.",
  },
  {
    id: "method",
    title: "How we ran it",
    seconds: 25,
    who: "L",
    steps: 2,
    cues: ["The flow", "Who finished"],
    script:
      "37 people started and 32 finished, 16 per version; all five who left were in B. Each new learner went to the version with fewer people, so groups stayed balanced. Everyone took the same 10-item pre-check and a matched 10-item post-check. We measured gain, factual and applied items, time, and a short survey.",
  },
  {
    id: "results",
    title: "What we found",
    seconds: 35,
    who: "L",
    steps: 3,
    cues: ["Everyone: 71 → 82%", "A vs B: p = .82", "Facts vs applied"],
    script:
      "The module works: scores rose from 71 to 82 percent, p under .001. But version A gained 10 points and version B 12, no real difference, p = .82. Most of the gain was factual, 51 to 80 percent; vitamin storage went from 38 to 88. Applied items started near 80 and stayed there. Both groups rated the module about 4.4 out of 5.",
  },
  {
    id: "whynull",
    title: "Why A ≈ B, and what we'd change",
    seconds: 30,
    who: "L",
    steps: 4,
    cues: ["Wrote before feedback", "Ceiling on applied", "Small sample", "More undergrads in B"],
    script:
      "Four reasons. B wrote before seeing feedback, so 58 percent of the explanations defended a wrong first answer. Applied items started near 80 percent, leaving no room. Sixteen per group only detects very large effects. And B happened to get more undergraduates. Next time: explain after feedback, harder transfer items, and balance by education.",
  },
  {
    id: "thanks",
    title: "Thank you",
    seconds: 10,
    who: "R+L",
    steps: 1,
    script: "Thank you. You can try the module at this link. We're happy to take questions.",
  },
];

export const TOTAL_SECONDS = SLIDES.reduce((a, s) => a + s.seconds, 0);
/** Preview link: events are flagged as preview, so scans during the talk stay out of the study data. */
export const MODULE_URL = "https://nutrition-module-abtest-v2.vercel.app/?preview=1";
