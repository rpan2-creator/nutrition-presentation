/*
  The deck, slide by slide, following the Presentation Revision Plan (Dec 2):
  15 slides in rubric order, 6:30. Lexuan presents the design (1–8), Ruilin
  the A/B test and data (9–15). Words: "lesson" for a unit of the module,
  "learning goal" for what it teaches, "KC" for the knowledge it needs.
  Numbers are the 32-finisher cut (37 consented and started).
*/

export type Who = "L" | "R" | "R+L";
export interface SlideMeta {
  id: string;
  title: string;
  seconds: number;
  who: Who;
  steps: number;
  rubric?: string;
  script: string;
  /** what plays on screen, for the presenter */
  screen?: string[];
  /** facts to keep for Q&A, not on the slide */
  notes?: string[];
}

export const SPEAKERS: Record<Who, string> = { L: "Lexuan", R: "Ruilin", "R+L": "Lexuan + Ruilin" };

export const SLIDES: SlideMeta[] = [
  {
    id: "title",
    title: "What's in your bowl?",
    seconds: 10,
    who: "L",
    steps: 1,
    script: "We're Lexuan and Ruilin. “What's in your bowl?” is a 30-minute nutrition module for college students, with an A/B test of self-explanation.",
    screen: ["The module's home-page opening plays by itself: ingredients spin with their roles, then land on the plate."],
  },
  {
    id: "problem",
    title: "The problem, target learners, domain",
    seconds: 30,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "Our problem is a knowing–doing gap: students hold nutrition facts but can't apply them to a real meal. A TV cooking show raised knowledge without changing behavior, while modules built on decision practice improved reasoning. Our target learners are college students with no formal nutrition training. The domain is everyday nutrition, taught as one 30-minute unit of five lessons grounded in the Dietary Guidelines.",
  },
  {
    id: "goals",
    title: "Five learning goals and their KCs",
    seconds: 25,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "We wrote one measurable learning goal per lesson and decomposed each into knowledge components, typed by KLI as facts, concepts, principles or skills. Each goal is assessed by two matched pre/post items: three factual, six applied and one written explanation. The goals align with SHAPE America standards on using health information and decision-making.",
  },
  {
    id: "cta",
    title: "What the CTA showed",
    seconds: 35,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "Our cognitive task analysis had three stages: a theoretical task model, a Google Form pilot with four testers from novice to expert, and a novice–expert think-aloud. Both could classify protein foods, so that KC was not the gap. The novice lacked a model of food energy, changed foods but never portions, and justified choices with “healthy” labels. The expert reasoned from the goal to quantities to the whole day, and justified every choice.",
    screen: ["Expert and novice walk the same six reasoning steps; the novice's misses pop up with her own words."],
  },
  {
    id: "because",
    title: "Because our CTA showed …, we designed …",
    seconds: 20,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "Each CTA finding became a design decision and a knowledge component. The missing energy model became lesson 1's worked example. Portion errors became lesson 4's hand-portion practice. The missing justification became item 9, and the one step version B adds.",
    notes: ["Two CTA KCs were dropped after the first dietitian: turning a goal into criteria, and current vs target. They belonged to prescribing a whole-day plan, which she advised against."],
  },
  {
    id: "backward",
    title: "Built backward",
    seconds: 20,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "We used backward design: goal first, then knowledge components, then assessment items, then practice, and instruction last. For goal 5, items 6 and 10 are the evidence, Jamie's day is the practice, and lesson 5 is the instruction. Every goal is assessed twice.",
    screen: ["Each goal's column lights up in turn: goal → KCs → test items → Try-it → lesson."],
  },
  {
    id: "iteration",
    title: "Five rounds of iteration",
    seconds: 20,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "Five rounds of iteration shaped the module. The pilot raised item difficulty through application. The first dietitian moved us from prescriptive meal plans to principles. Learner think-alouds made us sequence instruction before practice. The second dietitian led us to cut energy equations, applying coherence, and the study pilot made hints point to cues, not answers.",
  },
  {
    id: "principles",
    title: "The module's design and principles",
    seconds: 35,
    who: "L",
    steps: 1,
    rubric: "Parts 1–2",
    script:
      "Each screen applies a multimedia principle. Lesson 1 pretrains the key terms. Lessons are segmented and learner-paced, with practice after instruction. Food images sit right next to their energy values: multimedia and contiguity. Practice gives two attempts with explanatory feedback; here, adding lunch updates Jamie's energy curve immediately. Bo adds personalization and embodiment. Under each tile, log data shows the feature was used as intended.",
    screen: ["Jamie's day plays by itself: meals are dragged in, warnings clear, Jamie's face changes.", "Six principle tiles loop, each with the log data behind it."],
    notes: ["Redundancy risk: Bo's voice repeats his caption. It is off by default and narrates short tips, not lesson text."],
  },
  {
    id: "why",
    title: "Why self-explanation",
    seconds: 25,
    who: "R",
    steps: 1,
    rubric: "Part 2",
    script:
      "Thanks, Lexuan. We tested self-explanation because it targets the CTA gap: justification. In KLI terms, facts are learned through practice and feedback, which both versions get, while principles need sense-making, which self-explanation supports. Item 9 measures that reasoning directly. Our hypothesis: B gains more, mainly on applied items and item 9.",
  },
  {
    id: "ab",
    title: "Treatment vs control",
    seconds: 40,
    who: "R",
    steps: 1,
    rubric: "Part 2",
    script:
      "This is a between-subjects design with one manipulated variable. Both versions share lessons, tasks and feedback. In A, the control, learners answer, get feedback, then read the expert explanation. In B, learners first write a one-sentence self-explanation, then compare it with the expert's key points, following Chi. Everything else is held constant.",
    screen: ["A and B play the same breakfast task side by side. A gets feedback at once; B writes a sentence first, then ticks the key points."],
  },
  {
    id: "experiment",
    title: "The experiment",
    seconds: 30,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "Our sample matched the target population: 28 of 32 had no formal nutrition training, though it skewed older, with 13 graduate students. 37 consented and 32 completed, 16 per condition, with assignment balanced by arrival order. We measured matched pre/post scores, factual and applied subscores, process logs and a survey. Six rushed or interrupted sessions were flagged, and every analysis was run with and without them.",
    notes: ["Item 9 (written) is scored by two raters separately; the scores here use the 9 auto-scored items."],
  },
  {
    id: "results",
    title: "Results",
    seconds: 35,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "Both conditions improved significantly: A from 72 to 83 percent, p = .011, and B from 69 to 81, p = .030. But the confidence interval for the difference crosses zero, p = .82, and baselines were equivalent. The result is robust to excluding flagged sessions. So we found no added effect of self-explanation, and the interval rules out a large one.",
    notes: ["B's significance rests partly on one learner who went 4 → 9 over a 39-hour session; without them B = +9 pts, p = .054.", "Data check: 6 sessions flagged (module < 10 min, median test item < 6 s, or session > 4 h), 3 per group. Without them: all 73 → 84% (p < .001); A +14 (p = .002), B +9 (p = .065); B − A −5 pts (p = .35).", "Overall 70.5% → 81.6% (+11.1 pts, 95% CI 5.0 to 17.2). The analysis page rounds the start to 71%."],
  },
  {
    id: "gain",
    notes: ["Applied without Q1 (its post version was harder): A +3.8, B +11.2, B − A +7.5 (p = .36); adjusting for the pre-check, +1.0 (p = .85); without the flagged sessions, 0.0.", "Q7 (protein and fiber per 200 kcal): A 69 → 81%, B 62 → 88%."],
    title: "Where the gain came from",
    seconds: 25,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "The gains came from factual knowledge components, about 30 points in each group. Applied items started near ceiling, around 80 percent. B's 4-point applied advantage is in the predicted direction, but its interval crosses zero and it disappears after exclusions. The process data does support the practice principle: first-attempt accuracy predicted post-test scores beyond the pre-test.",
  },
  {
    id: "wrong",
    title: "Prepare to be wrong",
    seconds: 30,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "So our data support the module, not an added benefit of self-explanation. Four reasons. B explained before feedback, so 58 percent of explanations justified wrong answers. Explanations were brief, about one sentence. Gains were factual, where KLI predicts self-explanation helps least, and applied items hit a ceiling. And with 16 per group, we only had power for large effects. Next time: explain after feedback, harder transfer items, and a larger sample.",
  },
  {
    id: "thanks",
    title: "Thank you",
    seconds: 10,
    who: "R+L",
    steps: 1,
    script: "Thank you. Scan the code to try the module. We're happy to take questions.",
  },
];

export const TOTAL_SECONDS = SLIDES.reduce((a, s) => a + s.seconds, 0);
/** Preview link: events are flagged as preview, so scans during the talk stay out of the study data. */
export const MODULE_URL = "https://nutrition-module-abtest-v2.vercel.app/?preview=1";
