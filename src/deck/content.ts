/*
  The deck, slide by slide, following the "SD6 Final Presentation — Updated
  Outline" (Dec 2): 15 slides, 6:30. Lexuan presents the design (1–8),
  Ruilin presents the A/B test and the data (9–15). Numbers are the
  32-finisher cut.
*/

export type Who = "L" | "R" | "R+L";
export interface SlideMeta {
  id: string;
  title: string;
  seconds: number;
  who: Who;
  /** click-reveals on the slide (1 = everything plays on its own) */
  steps: number;
  rubric?: string;
  script: string;
  /** what plays on screen, for the presenter */
  screen?: string[];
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
    screen: ["The home page's lunch ballet plays by itself: ingredients spin with their roles, then land on the plate."],
  },
  {
    id: "problem",
    title: "The problem and our target learners",
    seconds: 25,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "College is the first time most students decide what, when and how much to eat. They know facts like “protein builds muscle” but struggle to use them at a real meal. Prior work agrees: a cooking show raised college students' knowledge but barely changed behavior, while interactive modules with a decision framework improved reasoning. So we designed for college students with no formal nutrition training, and taught decisions, not just facts.",
  },
  {
    id: "goals",
    title: "Five learning goals",
    seconds: 25,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "We wrote one measurable goal per big idea, and each is tested by two matched pre and post items. The goals move from naming what is in food to planning a real day, which matches the health-education standards on using information and making decisions.",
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
    seconds: 25,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "Each finding became a design move. The novice didn't know what food energy is, so big idea 1 teaches energy per gram and reading a label. She changed foods but never amounts, so big idea 4 teaches hand portions: adjust amounts, don't delete roles. And she couldn't justify her choices, so justifying became the one thing version B practices.",
  },
  {
    id: "backward",
    title: "Built backward",
    seconds: 20,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "For each big idea we wrote the goal, then the two test items that show it, then the practice, and only then the lessons. “Plan when to eat around your day” is tested by items 6 and 10, practiced in Jamie's day, and taught on the timing slides. Every idea is tested twice.",
    screen: ["Each column lights up in turn: goal → test items → Try-it → lessons."],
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
    screen: ["A marker travels through the five rounds; each card shows what we heard and what changed. The module outline below grows from 4 parts to 5 big ideas."],
  },
  {
    id: "principles",
    title: "Why the module looks this way",
    seconds: 35,
    who: "L",
    steps: 1,
    rubric: "Parts 1–2",
    script:
      "Each screen applies a course principle. Big idea 1 teaches the key terms first, which is pretraining, and every lesson is short, learner-paced slides, which is segmenting. Foods are pictures you open, with calories printed right under each one: multimedia and contiguity. Practice is hands-on with two tries and an explanation. Watch: lunch goes in, and Jamie's energy line changes right away. Bo speaks to you and points, which is personalization and embodiment.",
    screen: ["Jamie's day plays by itself: meals are dragged in, warnings clear, Jamie's face changes.", "Six principle tiles loop, each with the log data behind it."],
  },
  {
    id: "ab",
    title: "Treatment vs control",
    seconds: 45,
    who: "R",
    steps: 1,
    rubric: "Part 2",
    script:
      "Thanks, Lexuan. Now the A/B test. Everything is identical except one step at the five Try-it tasks. In A, the control, the learner answers, gets a hint after a first miss, then the answer and why. In B, before feedback, the learner writes one sentence: “Which idea does your choice use, and why does it help here?” After feedback, they tick which of the expert's key points their sentence made. That is self-explanation compared with an expert, after Chi.",
    screen: ["A and B play the same breakfast task side by side. A gets feedback right away; B writes a sentence first, then ticks the key points."],
  },
  {
    id: "aligned",
    title: "Why this principle, aligned",
    seconds: 25,
    who: "R",
    steps: 1,
    rubric: "Part 2",
    script:
      "Both versions share the same goals, lessons and tasks, so B adds only justification. That was the CTA gap: the novice could choose but not say why. Self-explanation, from Chi's work, targets that kind of sense-making, and item 9 asks for the same reasoning. Goal, gap, treatment and measure line up.",
  },
  {
    id: "method",
    title: "Who took part, and how we ran it",
    seconds: 30,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "Our participants match our target learners closely: 28 of 32 had no formal nutrition training, and most learned from social media or fitness. They skew a little older, with 13 graduate students. 38 started and 32 finished, 16 per version; each new learner went to the version with fewer people. Everyone took a 10-item pre-check, the module, a matched post-check and a short survey, and the site logged every step.",
  },
  {
    id: "results",
    title: "What we found",
    seconds: 35,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "The module works. Across 32 learners, scores rose from 71 to 82 percent, p under .001. Version A gained 10 points and version B 12, and that difference is not real, p = .82; comparing learners who started at the same score gives the same answer. Most of the gain was factual: which vitamins are stored went from 38 to 88 percent, and calories per gram from 50 to 84. Applied items started near 80 percent and barely moved. Both groups rated the module about 4.4 out of 5.",
  },
  {
    id: "process",
    title: "Where learners slowed down",
    seconds: 20,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "The logs show how learning happened. Getting a practice task right on the first try predicted the post-check, even after the pre-check; time and clicks did not. The hardest tasks were the ones our CTA flagged: sorting foods with several roles, 3 percent right first time, and planning Jamie's whole day, 12 percent. And the second try fixed only a quarter of misses.",
  },
  {
    id: "whynull",
    title: "Why A ≈ B, and what we'd change",
    seconds: 30,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "Why no difference? First, B wrote before feedback, so 58 percent of explanations defended a wrong answer, and those covered fewer of the expert's points. Second, explanations were short, about one sentence. Third, by KLI, self-explanation helps with principles, but our gains came from facts, and applied items started near 80 percent. And 16 per group only detects very large effects. Next: explain after feedback, harder transfer items, and more learners.",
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
