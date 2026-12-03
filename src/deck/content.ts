/*
  The deck, following the Slide Revision Plan: 17 slides, then 3 backups.
  Lexuan presents the design (1–9), Ruilin the A/B test and data (10–17).
  Words: "lesson" for a unit of the module, "learning goal" for what it
  teaches, "KC" for the knowledge it needs. Numbers are the 32 finishers.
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
  /** backup slide, shown only if asked */
  backup?: boolean;
}

export const SPEAKERS: Record<Who, string> = { L: "Lexuan", R: "Ruilin", "R+L": "Both" };

export const SLIDES: SlideMeta[] = [
  {
    id: "title",
    title: "What's in your bowl?",
    seconds: 10,
    who: "L",
    steps: 1,
    script:
      "Hi everyone. Our project is What's in Your Bowl, a thirty-minute nutrition unit for college students, which we used to run an A/B test of self-explanation.",
    screen: ["The module's home-page opening plays by itself: ingredients spin with their roles, then land on the plate."],
  },
  {
    id: "problem",
    title: "The problem, target learners, domain",
    seconds: 28,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "We started from a knowing-doing gap. A cooking show for college students raised their nutrition knowledge but barely changed what they ate. In contrast, adding a decision-making framework to online modules improved students' critical thinking about food choices. So our unit practices decisions, not only facts. Our learners are college students with no formal nutrition training, and the domain is everyday nutrition, aligned with SHAPE America Health Education Standards one and five.",
    screen: ["Two evidence cards draw their trend lines: knowledge rises, eating stays flat; critical thinking rises."],
    notes: ["Clifford, Anderson, Auld & Champ (2009), JNEB 41(3), 194–200.", "McNamara, Sweetman, Connors, Lofgren & Greene (2020), JNEB 52(4), 343–350."],
  },
  {
    id: "goals",
    title: "Three learning goals, in ABCD form",
    seconds: 25,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "We wrote three goals in ABCD form, and they build on each other. First, students know what a food provides. Second, they choose a meal for a situation and explain why; that's the goal our A/B test targets. Third, they plan eating across a whole day. Each goal is checked by matched pre and post items.",
    screen: ["Goal 2's sentence highlights Audience, Condition, Behavior and Degree in turn."],
    notes: ["Full goal → KC → item → Try-it → lesson grid is backup slide 18."],
  },
  {
    id: "cta",
    title: "What the CTA showed",
    seconds: 35,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "To find what's hard about these goals, we ran a cognitive task analysis: a task model, a pilot of the test with four people from novice to expert, and a novice-expert think-aloud. Both could name protein foods, so that wasn't the gap. The novice had no working idea of food energy, changed foods but never amounts, and defended choices by calling foods healthy. The expert started from the goal, worked out amounts and explained every choice.",
    screen: ["Expert and novice walk the same reasoning steps; the novice's misses pop up with her own words."],
  },
  {
    id: "because",
    title: "Because our CTA showed …, we designed …",
    seconds: 20,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "Each finding became a design decision. No model of food energy: lesson one teaches energy per gram with a worked example. No adjusting amounts: lesson four practices portions by hand. No justification: that became the one step version B adds.",
    notes: ["Two CTA KCs were dropped after the first dietitian: turning a goal into criteria, and current vs target."],
  },
  {
    id: "backward",
    title: "Backward design, traced for goal 2",
    seconds: 20,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "We built backward. Take goal two. The desired result is choosing a lasting meal and justifying it, with two KCs: digestion speed and explaining a choice. The evidence is item one, the steadiest snack, and item nine, Riley's roll. The learning plan is two Try-it tasks, Jamie's exam breakfast and Which one lasts, inside lesson two. Across the unit: three goals, ten KCs, ten items, ten tasks, five lessons.",
    screen: ["Three columns reveal in order; the correct Q1 snack is picked and a Q9 answer types itself."],
    notes: ["Wiggins & McTighe (2005), Understanding by Design, 2nd ed."],
  },
  {
    id: "module",
    title: "The module",
    seconds: 20,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "Here is the module itself: five lessons, each tagged to the goals it serves. Every lesson runs the same loop: learn on short slides, try a practice task with two attempts, and get feedback that explains why.",
    screen: ["Each lesson card lifts in turn while its learn → try → feedback bar fills."],
  },
  {
    id: "principles",
    title: "The module's design and principles",
    seconds: 35,
    who: "L",
    steps: 1,
    rubric: "Parts 1–2",
    script:
      "Each part of the interface follows a course principle. Lesson one pretrains key terms that lessons two to five reuse. Lessons are segmented, with practice after instruction. Foods appear as images with their calories right beside them, for multimedia and contiguity. Practice gives two tries with explanatory feedback; here Jamie's energy curve updates as meals are added. Bo adds personalization and embodiment. Under each panel is what we saw in the logs.",
    screen: ["Jamie's day plays by itself.", "Six principle tiles loop, each with 'What we saw'."],
    notes: ["Redundancy: Bo's voice is off by default; learners choose it."],
  },
  {
    id: "iteration",
    title: "Five rounds of iteration",
    seconds: 20,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "The design went through five rounds. The test pilot pushed us toward applied items. A CMU dietitian advised against prescribed meal plans, so we taught principles. Learner think-alouds led us to put instruction before practice. A nutrition expert helped us cut energy equations, for coherence, and the final pilot caught hints that gave answers away.",
    notes: ["Dietitian names are shown generically; use names only if they agreed."],
  },
  {
    id: "why",
    title: "Why self-explanation",
    seconds: 22,
    who: "R",
    steps: 1,
    rubric: "Part 2",
    script:
      "For the A/B test we chose self-explanation because it targets goal two and the gap the CTA found: justification. In KLI terms, facts are learned through practice and feedback, which both versions have. Principles need sense-making, which self-explanation supports, following Chi. So we predicted version B would gain more, mainly on applied items.",
    notes: ["Chi et al. (1989), Cognitive Science 13(2); Chi et al. (1994), Cognitive Science 18(3).", "Item 9 is not scored, so the hypothesis is about applied items only."],
  },
  {
    id: "ab",
    title: "Treatment vs control",
    seconds: 35,
    who: "R",
    steps: 1,
    rubric: "Part 2",
    script:
      "This is a between-subjects design with one manipulation. Both versions have the same lessons, tasks and feedback. In version A, learners answer and read the expert explanation. In version B, they first write one sentence explaining their choice, then tick which of the expert's key points they covered. That happens at five of the ten Try-it tasks, one per lesson. Nothing else differs.",
    screen: ["A and B play the same breakfast task side by side."],
  },
  {
    id: "flow",
    title: "Study flow",
    seconds: 15,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "Every learner followed the same path online, in about forty-five minutes: consent, a ten-item pre-check, the module in version A or B, a matched ten-item post-check, and a six-item survey.",
    screen: ["A token moves along the five steps; the module step forks into A and B."],
  },
  {
    id: "people",
    title: "Participants",
    seconds: 22,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "Thirty-two people finished, sixteen per version. We used balanced assignment: each new learner went to the version with fewer people, so the group depended on arrival time, not on who the learner was. The groups started out alike: the same nutrition background and a pre-check of seventy-two versus sixty-nine percent. Our sample is close to the target learners, though a little older.",
    notes: ["37 consented; B lost 5 (4 during lessons, 1 before the pre-check).", "Undergrads: A 7, B 11; adjusting for it does not change the result."],
  },
  {
    id: "results",
    title: "Results",
    seconds: 35,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "Both groups improved significantly. Version A went from seventy-two to eighty-three percent, and version B from sixty-nine to eighty-one. Each thin line is one learner. Across all thirty-two, the gain is eleven points. But A and B don't differ: the difference is one point four, with an interval from minus eleven to plus fourteen. The result holds without the six rushed or interrupted sessions. So writing did not add more.",
    screen: ["Per-learner lines rise in each panel, then the group mean draws on top."],
    notes: ["All: 70.5% → 81.6% (+11.1 pts, 95% CI 5.0 to 17.2). Rounded honestly, 70% → 82%.", "B's outlier slide is backup 20."],
  },
  {
    id: "gain",
    title: "Where the gain came from",
    seconds: 28,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "Most of the gain was factual, about thirty points in each group, while applied items started near eighty percent and barely moved. By goal, goal one rose from fifty-three to seventy-five percent; that is where the learning happened. Goal three was already known. For goal two, the post version of item one was harder and item nine isn't scored yet. The logs support the practice design: first-try accuracy predicted the post-check.",
    notes: ["B − A interval chart by factual/applied is backup 19.", "Applied: B +4.2 pts over A, p = .53; −2.6 without the flagged sessions."],
  },
  {
    id: "wrong",
    title: "Prepare to be wrong",
    seconds: 28,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "So the data support the module, but not an added benefit from writing. Four likely reasons. B wrote before feedback, so many explanations defended a wrong answer. Explanations were short. The gains were in goal one, mostly facts; goals two and three started high or weren't fully measured. And sixteen per group only detects large effects. Next time: explain after feedback, harder transfer items, more learners.",
  },
  {
    id: "thanks",
    title: "Thank you",
    seconds: 12,
    who: "R",
    steps: 1,
    script:
      "The module worked for both groups; writing an explanation did not add more, yet. Thank you. Scan the code to try the module, and we're happy to take questions.",
  },
  {
    id: "b-grid",
    title: "Backup: goal → KCs → items → practice → lessons",
    seconds: 0,
    who: "R+L",
    steps: 1,
    script:
      "Backup. Show if asked how the goals map to KCs, items and lessons.",
    backup: true,
  },
  {
    id: "b-ci",
    title: "Backup: B − A interval by item type",
    seconds: 0,
    who: "R",
    steps: 1,
    script:
      "Backup. Show if asked whether writing helped on applied items.",
    backup: true,
  },
  {
    id: "b-outlier",
    title: "Backup: the B outlier",
    seconds: 0,
    who: "R",
    steps: 1,
    script:
      "Backup. One B learner went from four to nine of nine over a thirty-nine-hour session. Without them B gains nine points, p equals point zero five four.",
    backup: true,
  },
];

export const TOTAL_SECONDS = SLIDES.reduce((a, s) => a + s.seconds, 0);
/** index of the first backup slide */
export const FIRST_BACKUP = SLIDES.findIndex((s) => s.backup);
/** Preview link: events are flagged as preview, so scans during the talk stay out of the study data. */
export const MODULE_URL = "https://nutrition-module-abtest-v2.vercel.app/?preview=1";
