import { GOAL_KEYS, ROLE_KEYS, type Lesson, type Practice, type Slide, type Text } from "@/lib/learn";

/**
 * Learn content rules, shared by the book and skill-track tests: the shape
 * each app relies on, both languages present and in the right script, and
 * lengths that fit one phone screen per slide.
 */
export const AR = /[؀-ۿ]/;
export const LIMITS = { title: 70, body: 240, item: 100, line: 170, takeaway: 200, situation: 230, option: 170, why: 210, tagline: 80, bigIdea: 320 } as const;

export function textProblems(t: Text | undefined, where: string, max: number): string[] {
  if (!t) return [`${where}: missing`];
  const out: string[] = [];
  if (!t.en?.trim()) out.push(`${where}: empty English`);
  if (!t.ar?.trim()) out.push(`${where}: empty Arabic`);
  if (t.en && AR.test(t.en)) out.push(`${where}: Arabic letters in the English text`);
  if (t.ar && !AR.test(t.ar)) out.push(`${where}: the Arabic text has no Arabic letters`);
  if (t.ar && /[,?;]/.test(t.ar)) out.push(`${where}: Latin punctuation in Arabic (use ، ؟ ؛)`);
  if (t.en && t.en.length > max) out.push(`${where}: English is ${t.en.length} characters (max ${max})`);
  if (t.ar && t.ar.length > Math.round(max * 1.15)) out.push(`${where}: Arabic is ${t.ar.length} characters (max ${Math.round(max * 1.15)})`);
  return out;
}

export function slideProblems(s: Slide, where: string): string[] {
  switch (s.kind) {
    case "cover":
      return [...(s.kicker ? textProblems(s.kicker, `${where}.kicker`, 40) : []), ...textProblems(s.title, `${where}.title`, 110)];
    case "idea":
      return [...textProblems(s.title, `${where}.title`, LIMITS.title), ...textProblems(s.body, `${where}.body`, LIMITS.body)];
    case "steps":
      return [
        ...textProblems(s.title, `${where}.title`, LIMITS.title),
        ...(s.steps.length < 2 || s.steps.length > 4 ? [`${where}: ${s.steps.length} steps (2–4)`] : []),
        ...s.steps.flatMap((x, i) => textProblems(x, `${where}.steps[${i}]`, LIMITS.item)),
      ];
    case "contrast":
      return [...textProblems(s.title, `${where}.title`, LIMITS.title), ...textProblems(s.avoid, `${where}.avoid`, 150), ...textProblems(s.instead, `${where}.instead`, 150)];
    case "script":
      return [
        ...textProblems(s.title, `${where}.title`, LIMITS.title),
        ...(s.lines.length < 2 || s.lines.length > 4 ? [`${where}: ${s.lines.length} lines (2–4)`] : []),
        ...s.lines.flatMap((l, i) => [...(l.who === "them" || l.who === "you" ? [] : [`${where}.lines[${i}]: who`]), ...textProblems(l.text, `${where}.lines[${i}]`, LIMITS.line)]),
      ];
    case "rule":
      return textProblems(s.text, `${where}.text`, 110);
    case "apply":
      return [...textProblems(s.title, `${where}.title`, LIMITS.title), ...textProblems(s.body, `${where}.body`, LIMITS.body)];
  }
}

export function lessonProblems(l: Lesson, owner: { idPrefix: string; needsCaution: boolean }): string[] {
  const w = l.id;
  const out: string[] = [];
  if (!l.id.startsWith(owner.idPrefix) || !/^[a-z0-9-]+\.[a-z0-9-]+$/.test(l.id)) out.push(`${w}: id must be "${owner.idPrefix}<kebab-slug>"`);
  out.push(...textProblems(l.title, `${w}.title`, 40));
  if (l.goals.length < 1 || l.goals.length > 3 || l.goals.some((g) => !GOAL_KEYS.includes(g))) out.push(`${w}: goals must be 1–3 of ${GOAL_KEYS.join(", ")}`);
  if (l.roles.some((r) => !ROLE_KEYS.includes(r))) out.push(`${w}: unknown role`);
  if (l.minutes < 1 || l.minutes > 3) out.push(`${w}: minutes 1–3`);
  if (l.slides.length < 4 || l.slides.length > 7) out.push(`${w}: ${l.slides.length} slides (4–7)`);
  if (l.slides[0]?.kind !== "cover") out.push(`${w}: first slide must be a cover`);
  if (l.slides.at(-1)?.kind !== "apply") out.push(`${w}: last slide must be "apply"`);
  if (l.slides.slice(1, -1).some((s) => s.kind === "cover" || s.kind === "apply")) out.push(`${w}: cover and apply only first and last`);
  l.slides.forEach((s, i) => out.push(...slideProblems(s, `${w}.slides[${i}]`)));
  out.push(...textProblems(l.takeaway, `${w}.takeaway`, LIMITS.takeaway));
  out.push(...textProblems(l.practice.situation, `${w}.practice.situation`, LIMITS.situation));
  out.push(...textProblems(l.practice.question, `${w}.practice.question`, 90));
  if (l.practice.options.length !== 3) out.push(`${w}: practice needs exactly 3 options`);
  if (l.practice.options.filter((o) => o.correct).length !== 1) out.push(`${w}: practice needs exactly one correct option`);
  l.practice.options.forEach((o, i) => out.push(...textProblems(o.text, `${w}.practice.options[${i}].text`, LIMITS.option), ...textProblems(o.why, `${w}.practice.options[${i}].why`, LIMITS.why)));
  if (owner.needsCaution && !l.caution) out.push(`${w}: books with a note need a "caution" on every lesson`);
  if (l.caution) out.push(...textProblems(l.caution, `${w}.caution`, LIMITS.body));
  return out;
}

export function practiceProblems(p: Practice, where: string): string[] {
  const out: string[] = [];
  out.push(...textProblems(p.situation, `${where}.situation`, LIMITS.situation));
  out.push(...textProblems(p.question, `${where}.question`, 90));
  if (p.options.length !== 3) out.push(`${where}: needs exactly 3 options`);
  if (p.options.filter((o) => o.correct).length !== 1) out.push(`${where}: needs exactly one correct option`);
  p.options.forEach((o, i) => out.push(...textProblems(o.text, `${where}.options[${i}].text`, LIMITS.option), ...textProblems(o.why, `${where}.options[${i}].why`, LIMITS.why)));
  return out;
}

/**
 * Share of questions whose correct option is the strictly longest, in either
 * language. With three options chance is about a third; much more and people
 * can pass by picking the longest answer instead of learning anything.
 */
export function longestCorrectShare(questions: Practice[]): number {
  if (!questions.length) return 0;
  const longest = (p: Practice, lang: "en" | "ar") => {
    const c = p.options.find((o) => o.correct);
    return Boolean(c) && p.options.every((o) => o === c || o.text[lang].length < c!.text[lang].length);
  };
  return questions.filter((p) => longest(p, "en") || longest(p, "ar")).length / questions.length;
}
