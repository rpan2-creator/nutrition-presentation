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
    script: "Hi, we're Lexuan and Ruilin. This is “What's in your bowl?”, a 30-minute nutrition module for college students, and an A/B test of self-explanation.",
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
      "Knowing nutrition facts is not enough. A cooking show for college students raised their knowledge but barely changed what they ate, while modules that practiced decisions improved reasoning. So we designed for college students with no formal nutrition training, who now choose their own food, and built a 30-minute unit that practices real choices, based on the Dietary Guidelines and the Harvard Healthy Eating Plate.",
  },
  {
    id: "goals",
    title: "Five learning goals and their KCs",
    seconds: 25,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "We wrote one measurable learning goal per lesson. Each goal names the knowledge components it needs, from facts like energy per gram to principles like what makes a meal last, and each is tested by two matched pre and post items. The goals move from naming what is in food to planning a real day, which matches the health-education standards on using information and making decisions.",
  },
  {
    id: "cta",
    title: "What the CTA showed",
    seconds: 35,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "Our CTA had three stages. We drafted a model of the reasoning, piloted the whole test in a Google Form with four people from novice to expert, and ran a novice-versus-expert think-aloud. The pilot cut repetitive items and made questions harder through application. The think-aloud showed both could name protein foods, so that was not the gap. The novice asked “What is food energy anyway?”, changed foods but never amounts, and called foods good without saying why. The expert went from the goal to amounts to the whole day, and justified each choice.",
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
      "Each finding became a design move and a knowledge component. The novice didn't know what food energy is, so lesson 1 teaches energy per gram with a worked example. She changed foods but never amounts, so lesson 4 teaches hand portions. She couldn't justify her choices, so explaining a choice became a KC, test item 9, and the one thing version B practices.",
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
      "For each learning goal we named its knowledge components, then wrote the two test items, then the practice, and only then the lessons. Goal 5, plan when to eat around your day, is tested by items 6 and 10, practiced in Jamie's day, and taught in lesson 5. Every learning goal is tested twice.",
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
      "The Google Form pilot rewrote our test. A dietitian told us not to prescribe meal plans, so we taught principles. Two learner tests made us teach before practice and lock each step. A second dietitian replaced energy equations with meal timing, which is the coherence principle, and our pilot removed hints that gave answers away.",
  },
  {
    id: "principles",
    title: "The module's design and principles",
    seconds: 35,
    who: "L",
    steps: 1,
    rubric: "Parts 1–2",
    script:
      "Each screen applies a course principle. Lesson 1 teaches the key terms used later, which is pretraining. Every lesson is short, learner-paced slides with practice after instruction, which is segmenting. Foods are pictures you open, with calories printed right under each one: multimedia and contiguity. Practice is hands-on with two tries and an explanation. Watch: lunch goes in, and Jamie's energy line changes right away. Bo speaks to you and points, which is personalization and embodiment.",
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
      "Thanks, Lexuan. Now the A/B test, and first why this principle. The CTA gap was justification: the novice could choose but not say why. Self-explanation, from Chi's work, targets exactly that kind of sense-making, and item 9 asks for the same reasoning. By KLI, facts improve with practice and feedback, which both versions get; principles need sense-making, which self-explanation supports. So we predicted B would gain more on applied items and item 9.",
  },
  {
    id: "ab",
    title: "Treatment vs control",
    seconds: 40,
    who: "R",
    steps: 1,
    rubric: "Part 2",
    script:
      "Everything is identical except one step at the five Try-it tasks. In A, the control, the learner answers, gets a hint after a first miss, then the answer and why. In B, before feedback, the learner writes one sentence: “Which idea does your choice use, and why does it help here?” After feedback, they tick which of the expert's key points their sentence made. That is self-explanation compared with an expert, after Chi.",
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
      "Our participants match our target learners closely: 28 of 32 had no formal nutrition training, and most learned from social media or fitness. They skew a little older, with 13 graduate students. 37 consented and started and 32 finished, 16 per version; the five who left were all in B, four during the lessons. Each new learner went to the version with fewer people. Everyone took a 10-item pre-check, the module, a matched post-check and a short survey, and the site logged every step. Nobody skipped a test item; six sessions were rushed or interrupted, three per group, so we report all 32 and re-check without them.",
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
      "The module worked for both groups. Group A went from 72 to 83 percent, a significant gain, p = .011. Group B went from 69 to 81 percent, also significant, p = .030. On the right, both intervals clear zero, but the difference between them crosses zero, p = .82, and the groups started at the same level. This holds without the rushed sessions too. So writing an explanation did not add learning beyond reading the expert's, and the interval rules out a large benefit.",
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
      "Where did the gain come from? Facts: both groups gained about 30 points; which vitamins are stored went from 38 to 88 percent. Applied items started near 80 and barely moved. On applied items B gained 4 points more than A, the direction we predicted, but the interval crosses zero and the edge disappears without the rushed sessions. So our data are consistent with a small benefit but do not show one. The logs show how learning happened: getting a practice task right the first time predicted the post-check, and the hardest tasks were the ones our CTA flagged.",
  },
  {
    id: "wrong",
    title: "Prepare to be wrong",
    seconds: 30,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "What our data support is that the module improved learning; what they don't show is an added benefit from writing. Why not? First, B wrote before feedback, so 58 percent of explanations defended a wrong answer, and those covered fewer of the expert's points. Second, explanations were short, about one sentence. Third, by KLI, self-explanation helps with principles, but our gains came from facts, and applied items started near 80 percent. And 16 per group only detects very large effects. B also had more undergraduates by chance; adjusting for it does not change the result. Next: explain after feedback, harder transfer items, and more learners.",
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
