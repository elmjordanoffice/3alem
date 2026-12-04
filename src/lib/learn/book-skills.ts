/**
 * Which framework sub-skills each book lesson builds, so the Library shows up
 * beside the skill you're learning ("From the library") and a skill's page can
 * point to the books that go deeper. Lessons about money have no framework
 * skill and live in the Library only.
 */
export const BOOK_SKILLS: Record<string, string[]> = {
  "never-split-the-difference.label": ["communication.listening", "collaboration.empathy"],
  "never-split-the-difference.mirror": ["communication.listening"],
  "never-split-the-difference.calibrated": ["communication.persuasion", "leadership.influence-without-authority"],
  "never-split-the-difference.thats-right": ["communication.listening", "communication.difficult-conversations"],
  "never-split-the-difference.accusation-audit": ["communication.difficult-conversations"],

  "influence.reciprocity": ["leadership.influence-without-authority", "communication.persuasion"],
  "influence.commitment": ["communication.persuasion", "management.follow-through"],
  "influence.social-proof": ["communication.persuasion"],
  "influence.authority": ["communication.persuasion"],
  "influence.scarcity": ["communication.persuasion", "judgment.ethical-judgment"],

  "how-to-win-friends.appreciate": ["leadership.developing-others", "collaboration.team-orientation"],
  "how-to-win-friends.their-wants": ["communication.adapting-to-audience", "communication.persuasion"],
  "how-to-win-friends.interest": ["collaboration.empathy", "communication.listening"],
  "how-to-win-friends.avoid-arguments": ["leadership.handling-conflict", "collaboration.empathy"],
  "how-to-win-friends.ask-dont-order": ["leadership.influence-without-authority", "management.delegation"],

  "crucial-conversations.start-with-heart": ["communication.difficult-conversations", "collaboration.self-awareness"],
  "crucial-conversations.make-it-safe": ["communication.difficult-conversations", "leadership.handling-conflict"],
  "crucial-conversations.facts-not-stories": ["critical-thinking.spotting-assumptions", "communication.difficult-conversations"],
  "crucial-conversations.state-your-path": ["communication.difficult-conversations", "leadership.courage"],
  "crucial-conversations.who-does-what": ["management.follow-through", "management.delegation"],

  "the-48-laws-of-power.outshine": ["collaboration.stakeholder-management"],
  "the-48-laws-of-power.say-less": ["communication.clarity-structure"],
  "the-48-laws-of-power.reputation": ["leadership.ownership", "collaboration.stakeholder-management"],
  "the-48-laws-of-power.actions-not-arguments": ["leadership.influence-without-authority", "communication.persuasion"],
  "the-48-laws-of-power.plan-to-the-end": ["judgment.second-order-thinking", "management.planning-prioritisation"],

  "the-art-of-war.know-both-sides": ["collaboration.self-awareness", "critical-thinking.evaluating-evidence"],
  "the-art-of-war.win-before-you-fight": ["management.planning-prioritisation", "judgment.risk-calibration"],
  "the-art-of-war.win-without-fighting": ["leadership.handling-conflict", "judgment.trade-off-reasoning"],
  "the-art-of-war.be-like-water": ["adaptability.handling-new-information", "adaptability.comfort-with-ambiguity"],
  "the-art-of-war.care-and-discipline": ["leadership.developing-others", "management.performance-management"],

  "extreme-ownership.own-it": ["leadership.ownership"],
  "extreme-ownership.no-bad-teams": ["leadership.ownership", "management.performance-management"],
  "extreme-ownership.prioritize-execute": ["management.planning-prioritisation", "adaptability.composure-under-pressure"],
  "extreme-ownership.explain-the-why": ["leadership.setting-direction", "management.delegation"],
  "extreme-ownership.lead-up": ["leadership.influence-without-authority", "collaboration.stakeholder-management"],

  "thinking-fast-and-slow.two-systems": ["critical-thinking.logical-reasoning", "judgment.deciding-under-ambiguity"],
  "thinking-fast-and-slow.anchoring": ["critical-thinking.quantitative-reasoning", "critical-thinking.spotting-assumptions"],
  "thinking-fast-and-slow.what-you-see": ["critical-thinking.evaluating-evidence"],
  "thinking-fast-and-slow.loss-aversion": ["judgment.trade-off-reasoning"],
  "thinking-fast-and-slow.outside-view": ["management.planning-prioritisation", "judgment.risk-calibration"],

  "rich-dad-poor-dad.financial-literacy": ["critical-thinking.quantitative-reasoning"],
  "rich-dad-poor-dad.work-to-learn": ["adaptability.learning-speed"],
  "the-psychology-of-money.room-for-error": ["judgment.risk-calibration"],

  "atomic-habits.systems-over-goals": ["management.follow-through"],
  "atomic-habits.identity": ["collaboration.self-awareness"],
  "atomic-habits.habit-stacking": ["management.follow-through"],
  "atomic-habits.two-minute-rule": ["management.follow-through"],

  "deep-work.deep-vs-shallow": ["management.planning-prioritisation"],
  "deep-work.time-blocking": ["management.planning-prioritisation"],
  "deep-work.choose-your-tools": ["judgment.trade-off-reasoning"],
  "deep-work.shutdown-ritual": ["management.follow-through"],
};

/** Book lessons that build a sub-skill. */
export function bookLessonsFor(skill: string): string[] {
  return Object.entries(BOOK_SKILLS)
    .filter(([, skills]) => skills.includes(skill))
    .map(([id]) => id);
}
