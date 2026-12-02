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

export const SPEAKERS: Record<Who, string> = { L: "Script", R: "Script", "R+L": "Script" };

export const SLIDES: SlideMeta[] = [
  {
    id: "title",
    title: "What's in your bowl?",
    seconds: 12,
    who: "L",
    steps: 1,
    script: "Hi everyone. Our project is called What's in Your Bowl. It's a thirty-minute nutrition module for college students, and we used it to run an A/B test of self-explanation.",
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
      "We started from a knowing-doing gap. College students often know nutrition facts but struggle to use them when they choose a meal. Earlier work agrees: a cooking show for students raised knowledge but barely changed what they ate, while modules built on decision practice improved reasoning. Our target learners are college students with no formal nutrition training, and the unit covers everyday nutrition in five short lessons based on the Dietary Guidelines.",
  },
  {
    id: "goals",
    title: "Five learning goals and their KCs",
    seconds: 25,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "Each lesson has one measurable learning goal. We broke every goal into knowledge components and classified them with the KLI framework as facts, concepts, principles or skills. Each goal is measured by two matched items on the pre- and post-test. Three items are factual, six are applied, and one asks for a written explanation.",
  },
  {
    id: "cta",
    title: "What the CTA showed",
    seconds: 40,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "To find out where learners struggle, we ran a cognitive task analysis in three stages: a model of the task, a pilot of the full test with four people from novice to expert, and a novice-expert think-aloud. Both participants knew which foods contain protein, so that wasn't the gap. The novice had no working idea of food energy, changed foods but never amounts, and defended choices by calling foods healthy. The expert started from the goal, worked out amounts, checked the whole day, and explained every choice.",
    screen: ["Expert and novice walk the same six reasoning steps; the novice's misses pop up with her own words."],
  },
  {
    id: "because",
    title: "Because our CTA showed …, we designed …",
    seconds: 22,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "Each finding became a design decision. The novice had no model of food energy, so lesson one teaches energy per gram with a worked example. She never adjusted amounts, so lesson four practices portions by hand. She couldn't justify her choices, so justification became test item nine and the one step version B adds.",
    notes: ["Two CTA KCs were dropped after the first dietitian: turning a goal into criteria, and current vs target. They belonged to prescribing a whole-day plan, which she advised against."],
  },
  {
    id: "backward",
    title: "Built backward",
    seconds: 22,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "We built the module with backward design. For each goal we named the knowledge components, wrote the test items, designed the practice, and wrote the lesson last. Goal five, for example, is about timing meals around your day. Items six and ten measure it, Jamie's day is the practice, and lesson five teaches it.",
    screen: ["Each goal's column lights up in turn: goal → KCs → test items → Try-it → lesson."],
  },
  {
    id: "iteration",
    title: "Five rounds of iteration",
    seconds: 25,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "The design went through five rounds of testing. The test pilot pushed us toward applied items. A dietitian advised against prescribing meal plans, so we taught principles. Learner think-alouds showed people skipping ahead, so instruction now comes before practice. A second dietitian helped us cut energy equations, following the coherence principle, and our final pilot caught hints that gave the answer away.",
  },
  {
    id: "principles",
    title: "The module's design and principles",
    seconds: 40,
    who: "L",
    steps: 1,
    rubric: "Parts 1–2",
    script:
      "Each part of the interface follows a principle from the course. Lesson one pretrains the key terms. Lessons are segmented into short, learner-paced slides, with practice after instruction. Food images sit right next to their calorie values, applying multimedia and contiguity. Practice gives two attempts with explanatory feedback. Here, when a meal is added, Jamie's energy curve and mood update right away. Bo, the guide, adds personalization and embodiment. The numbers under each panel come from our logs.",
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
      "For the A/B test, we chose self-explanation because it targets the gap our CTA found, which was justification. In KLI terms, facts are learned through practice and feedback, and both versions had those. Principles need sense-making, and that is what self-explanation supports. So we predicted that version B would gain more, mainly on applied items and on item nine.",
  },
  {
    id: "ab",
    title: "Treatment vs control",
    seconds: 40,
    who: "R",
    steps: 1,
    rubric: "Part 2",
    script:
      "This is a between-subjects design with a single manipulation. Both versions have the same lessons, tasks and feedback. In version A, the control, learners answer and then read the expert explanation. In version B, learners first write one sentence explaining their choice, and after the feedback they check which of the expert's key points they covered. This follows Chi's work on self-explanation. Nothing else differs.",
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
      "Thirty-seven people consented and thirty-two finished, sixteen per condition, with each new participant assigned to the smaller group. The sample matched our target learners: twenty-eight had no formal nutrition training, though it skewed a little older, with thirteen graduate students. We measured pre- to post-test gain, factual and applied subscores, and process logs, and we flagged six rushed or interrupted sessions and ran every analysis with and without them.",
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
      "Both groups learned. Version A went from seventy-two to eighty-three percent, and version B from sixty-nine to eighty-one. Both gains are significant. The difference between the groups is not. Its confidence interval crosses zero, the p-value is point eight two, and the groups started at the same level. Removing the flagged sessions gives the same result. So writing an explanation did not add learning, and the interval rules out a large effect.",
    notes: ["B's significance rests partly on one learner who went 4 → 9 over a 39-hour session; without them B = +9 pts, p = .054.", "Data check: 6 sessions flagged (module < 10 min, median test item < 6 s, or session > 4 h), 3 per group. Without them: all 73 → 84% (p < .001); A +14 (p = .002), B +9 (p = .065); B − A −5 pts (p = .35).", "Overall 70.5% → 81.6% (+11.1 pts, 95% CI 5.0 to 17.2). The analysis page rounds the start to 71%."],
  },
  {
    id: "gain",
    notes: ["Applied without Q1 (its post version was harder): A +3.8, B +11.2, B − A +7.5 (p = .36); adjusting for the pre-check, +1.0 (p = .85); without the flagged sessions, 0.0.", "Q7 (protein and fiber per 200 kcal): A 69 → 81%, B 62 → 88%."],
    title: "Where the gain came from",
    seconds: 30,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "Most of the gain came from factual knowledge, about thirty points in each group. Applied items started near the ceiling, around eighty percent, and barely moved. Version B gained four points more on applied items, the direction we predicted, but the difference isn't reliable and disappears once flagged sessions are removed. The logs do support our practice design: first-try accuracy predicted post-test scores, even controlling for the pre-test.",
  },
  {
    id: "wrong",
    title: "Prepare to be wrong",
    seconds: 32,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "So the data support the module, but not an added benefit from self-explanation. We see four likely reasons. Version B explained before feedback, so more than half of the explanations defended a wrong answer. The explanations were short, usually one sentence. The gains were mostly factual, where self-explanation should help least. And with sixteen per group, we could only detect large effects. A follow-up would ask for explanations after feedback, use harder transfer items, and recruit more people.",
  },
  {
    id: "thanks",
    title: "Thank you",
    seconds: 12,
    who: "R+L",
    steps: 1,
    script: "Thank you. You can scan the code to try the module yourself, and we're happy to take questions.",
  },
];

export const TOTAL_SECONDS = SLIDES.reduce((a, s) => a + s.seconds, 0);
/** Preview link: events are flagged as preview, so scans during the talk stay out of the study data. */
export const MODULE_URL = "https://nutrition-module-abtest-v2.vercel.app/?preview=1";
