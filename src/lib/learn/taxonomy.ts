import type { GoalKey, RoleKey, Text } from "./types";

/** What people can choose to get better at, in the order the app offers them. */
export const GOALS: { key: GoalKey; label: Text }[] = [
  { key: "negotiate", label: { en: "Negotiate", ar: "التفاوض" } },
  { key: "influence", label: { en: "Persuade and influence", ar: "الإقناع والتأثير" } },
  { key: "communicate", label: { en: "Hard conversations", ar: "المحادثات الصعبة" } },
  { key: "lead", label: { en: "Lead people", ar: "قيادة الناس" } },
  { key: "career", label: { en: "Power and office politics", ar: "النفوذ وسياسة بيئة العمل" } },
  { key: "decide", label: { en: "Better decisions", ar: "قرارات أفضل" } },
  { key: "money", label: { en: "Money and wealth", ar: "المال والثروة" } },
  { key: "habits", label: { en: "Habits", ar: "العادات" } },
  { key: "focus", label: { en: "Focus and deep work", ar: "التركيز والعمل العميق" } },
];

/** What people do. */
export const ROLES: { key: RoleKey; label: Text }[] = [
  { key: "sales", label: { en: "Sales or business development", ar: "المبيعات أو تطوير الأعمال" } },
  { key: "manager", label: { en: "I manage a team", ar: "أدير فريقًا" } },
  { key: "founder", label: { en: "Founder or business owner", ar: "مؤسس أو صاحب عمل" } },
  { key: "hr", label: { en: "HR or recruiting", ar: "الموارد البشرية أو التوظيف" } },
  { key: "engineer", label: { en: "Engineering or technical", ar: "هندسة أو عمل تقني" } },
  { key: "freelancer", label: { en: "Freelancer or consultant", ar: "عمل حر أو استشارات" } },
  { key: "student", label: { en: "Student or starting out", ar: "طالب أو في بداية المسار" } },
  { key: "other", label: { en: "Something else", ar: "مجال آخر" } },
];

export const GOAL_KEYS = GOALS.map((g) => g.key);
export const ROLE_KEYS = ROLES.map((r) => r.key);

export const goalLabel = (k: GoalKey): Text => GOALS.find((g) => g.key === k)!.label;
export const roleLabel = (k: RoleKey): Text => ROLES.find((r) => r.key === k)!.label;
