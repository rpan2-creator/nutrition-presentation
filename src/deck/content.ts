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
    seconds: 30,
    who: "L",
    steps: 1,
    script:
      "Quick show of hands: who thinks they eat pretty healthy? Now keep your hand up if you could explain what today's lunch will do for your energy at three p.m. Most hands just went down, and that's our project, because knowing a meal is healthy isn't the same as knowing why it works. We built What's in Your Bowl, a thirty-minute nutrition unit, and used it for an A/B test on self-explanation.",
    screen: ["Start with the show of hands before the title.", "The module's home-page opening plays by itself: ingredients spin with their roles, then land on the plate."],
  },
  {
    id: "problem",
    title: "The problem, target learners, domain",
    seconds: 26,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "Research shows the same gap. A cooking show raised college students' nutrition knowledge but barely changed what they ate, while adding a decision-making framework to online modules improved their critical thinking about food choices. So our unit practices decisions instead of only facts. Our learners are college students with no formal nutrition training, and the content follows SHAPE America Standards one and five.",
    screen: ["Two evidence cards draw their trend lines: knowledge rises, eating stays flat; critical thinking rises."],
    notes: ["Clifford, Anderson, Auld & Champ (2009), JNEB 41(3), 194–200.", "McNamara, Sweetman, Connors, Lofgren & Greene (2020), JNEB 52(4), 343–350."],
  },
  {
    id: "goals",
    title: "Three learning goals, in ABCD form",
    seconds: 26,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "We wrote three learning goals in ABCD form, and each one builds on the last. First, students know what a food provides. Second, they choose a meal for a situation, like a three-hour class, and explain why, which is the goal our A/B test targets. Third, they plan eating across a whole day. Each goal is checked by matched pre- and post-check items.",
    screen: ["Goal 2's sentence highlights Audience, Condition, Behavior and Degree in turn."],
    notes: ["Full goal → KC → item → Try-it → lesson grid is backup slide 18."],
  },
  {
    id: "cta",
    title: "What the CTA showed",
    seconds: 27,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "To find what's hard about these goals, we ran a cognitive task analysis, with a test pilot and a novice-expert think-aloud. Both could name protein foods, so that wasn't the gap. The novice had no idea of food energy, swapped foods without changing amounts, and defended choices by calling foods healthy, while the expert started from the goal, worked out amounts and explained every choice.",
    screen: ["Expert and novice walk the same reasoning steps; the novice's misses pop up with her own words."],
  },
  {
    id: "because",
    title: "Because our CTA showed …, we designed …",
    seconds: 19,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "Each finding became a design decision. No model of food energy led to lesson one teaching energy per gram with a worked example, never adjusting amounts led to portion practice in lesson four, and not justifying choices became the extra step that version B adds.",
    notes: ["Two CTA KCs were dropped after the first dietitian: turning a goal into criteria, and current vs target."],
  },
  {
    id: "backward",
    title: "Backward design, traced for goal 2",
    seconds: 31,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "We used backward design, so the test came before the lessons. Following goal two, the desired result is choosing a lasting meal and explaining why, using two KCs, digestion speed and explaining a choice. The evidence is item one, the steadiest snack, and item nine about Riley's roll, and the learning plan is two Try-it tasks in lesson two. Across the unit that's three goals, ten KCs, ten items, ten tasks and five lessons.",
    screen: ["Three columns reveal in order; the correct Q1 snack is picked and a Q9 answer types itself."],
    notes: ["Wiggins & McTighe (2005), Understanding by Design, 2nd ed."],
  },
  {
    id: "module",
    title: "The module",
    seconds: 15,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "Here's the module: five lessons, each tagged with the goals it supports. Every lesson runs the same loop, where learners read short slides, try a practice task with two attempts, and get feedback that explains why.",
    screen: ["Each lesson card lifts in turn while its learn → try → feedback bar fills."],
  },
  {
    id: "principles",
    title: "The module's design and principles",
    seconds: 34,
    who: "L",
    steps: 1,
    rubric: "Parts 1–2",
    script:
      "Each part of the module follows a course principle. Lesson one pretrains key terms, and its key fact, calories per gram, went from fifty to eighty-four percent. Lessons are segmented, foods appear as pictures with calories right underneath for multimedia and contiguity, and practice gives two tries with explanatory feedback. Bo adds personalization and embodiment; his voice is off by default, and half the learners tried it. These numbers are what the logs showed; the only principle we tested head-to-head is self-explanation.",
    screen: ["Jamie's day plays by itself.", "Six principle tiles loop, each with 'What we saw'."],
    notes: ["Redundancy: Bo's voice is off by default; learners choose it.", "Voice: 16 of 32 turned it on at least once; 11 still had it on at the end.", "Only self-explanation was tested head-to-head; the other lines are log observations, not causal tests."],
  },
  {
    id: "iteration",
    title: "Five rounds of iteration",
    seconds: 21,
    who: "L",
    steps: 1,
    rubric: "Part 1",
    script:
      "The design went through five rounds of testing. The first pilot made our items more applied, a CMU dietitian steered us from meal plans to principles, and think-alouds moved instruction before practice. A nutrition expert helped us cut equations for coherence, and the final pilot caught hints that gave answers away.",
    notes: ["Dietitian names are shown generically; use names only if they agreed."],
  },
  {
    id: "why",
    title: "Why self-explanation",
    seconds: 24,
    who: "R",
    steps: 1,
    rubric: "Part 2",
    script:
      "We picked self-explanation because it matches goal two and the gap the CTA found, which was justification. In KLI terms, facts come from practice and feedback, which both versions have, but principles like why a meal lasts need sense-making, which self-explanation supports, based on Chi. So we predicted version B would gain more, mainly on applied items.",
    notes: ["Chi et al. (1989), Cognitive Science 13(2); Chi et al. (1994), Cognitive Science 18(3).", "Item 9 is not scored, so the hypothesis is about applied items only."],
  },
  {
    id: "ab",
    title: "Treatment vs control",
    seconds: 25,
    who: "R",
    steps: 1,
    rubric: "Part 2",
    script:
      "It's a between-subjects design with one change. Both versions share the same lessons, tasks and feedback. In version A, learners answer and read the expert's explanation, and in version B they first write one sentence explaining their choice, then check off which of the expert's key points they covered. That happens at five of the ten Try-it tasks, one per lesson.",
    screen: ["A and B play the same breakfast task side by side."],
  },
  {
    id: "flow",
    title: "Study flow",
    seconds: 12,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "Every learner followed the same steps online in about forty-five minutes: consent, a ten-item pre-check, the module in version A or B, a matched post-check, and a six-item survey.",
    screen: ["A token moves along the five steps; the module step forks into A and B."],
  },
  {
    id: "people",
    title: "Participants",
    seconds: 25,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "Thirty-two people finished, sixteen per version. We sent one link and couldn't control when anyone clicked. Each new learner went to the version with fewer people, with a coin flip for ties, so assignment didn't depend on who they were. Both groups had the same nutrition background, and our sample is close to our target learners, just a little older.",
    notes: ["37 consented; B lost 5 (4 during lessons, 1 before the pre-check).", "Assignment: fewer-people version wins; coin flip on ties. Pre-check 72% vs 69% (p = .47) is on the results slide.", "If asked: this is random and balanced assignment on arrival.", "Undergrads: A 7, B 11; adjusting for it does not change the result."],
  },
  {
    id: "results",
    title: "Results",
    seconds: 30,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "Here are the results. Each thin line is one learner, and the thick line is the group average. Both groups improved significantly: version A went from seventy-two to eighty-three percent, and version B from sixty-nine to eighty-one. All the p-values are below 0.05. Across all thirty-two learners, that's an eleven-point gain. The two groups started at the same level, and their gains were not different, p equal to point eight two. So the module helped both groups learn, but writing an explanation didn't add more on top of it.",
    screen: ["Per-learner lines rise in each panel, then the group mean draws on top."],
    notes: ["All: 70.5% → 81.6% (+11.1 pts, 95% CI 5.0 to 17.2). Rounded honestly, 70% → 82%.", "Cleaning rule (only this one in the talk): under 10 min active, pre-check answers under 5 s, or a break over 4 h → 6 sessions removed.", "B's outlier slide is backup 20."],
  },
  {
    id: "gain",
    title: "Where the gain came from",
    seconds: 40,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "So where did the gain come from? We broke the pre- and post-check items down by type and by goal. Factual items rose about thirty points in both groups, while applied items started near eighty percent and had little room to grow. By goal, goal one went from fifty-three to seventy-five percent, which is where most of the learning happened, and goal three was already known. Goal two's drop comes from a single auto-scored item, while in the practice activity on the same idea, ninety-seven percent were right on the first try. So we read it as a limit of our test, not as unlearning. We also used the activity logs to check that learners really engaged. A typical learner spent thirty active minutes, got fifty-eight percent of the practice activities right on the first try against thirty-three by guessing, and every learner opened optional extras. And first-try accuracy in practice predicted the post-check even after the pre-check, which random clicking couldn't produce.",
    notes: ["B − A interval chart by factual/applied is backup 19.", "Applied: B +4.2 pts over A, p = .53; −2.6 without the flagged sessions."],
  },
  {
    id: "wrong",
    title: "Prepare to be wrong",
    seconds: 32,
    who: "R",
    steps: 1,
    rubric: "Part 3",
    script:
      "So what does all this tell us? The module works: both groups learned, especially the facts in goal one, and the logs show learners were really engaged. But in our A/B test, writing an explanation didn't add a measurable benefit, and we see four reasons. First, B wrote before feedback, so more than half of the explanations defended a wrong answer. Second, the explanations were short, usually one sentence. Third, the gains were mostly facts, while goals two and three, where self-explanation should help most, started high or weren't fully measured. And fourth, with sixteen per group we could only detect large effects. So next time, we'd ask learners to explain after feedback, add harder transfer items, and recruit more learners.",
  },
  {
    id: "thanks",
    title: "Thank you",
    seconds: 14,
    who: "R",
    steps: 1,
    script:
      "So the module worked for both groups, and writing an explanation didn't add more, at least not yet. Thank you! Scan the code to try the module, and we're happy to take questions.",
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
