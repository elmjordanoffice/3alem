import { containsAny, normalize } from "@/lib/ai/offline/text";

const has = (text: string, word: string) => containsAny(text, [word]) !== null;

/**
 * Which of the role's skills a CV line speaks to, without a model. Framework
 * sub-skills use the word lists below; the role's own technical skills match
 * on the distinctive words of their names. Only skills the role assesses are
 * returned, so a claim never points at something this assessment can't test.
 */

const FRAMEWORK_WORDS: Record<string, string[]> = {
  "leadership.setting-direction": ["strategy", "strategic", "vision", "roadmap", "direction", "استراتيجية", "استراتيجي", "رؤية", "خارطة طريق"],
  "leadership.developing-others": ["mentor", "mentored", "coached", "coaching", "trained", "onboarded", "developed the team", "upskill", "تدريب", "دربت", "إرشاد", "توجيه", "تطوير الفريق"],
  "leadership.ownership": ["owned", "accountable", "end-to-end", "end to end", "مسؤولية كاملة", "من البداية إلى النهاية"],
  "leadership.influence-without-authority": ["cross-functional", "influenced", "aligned stakeholders", "buy-in", "بين الإدارات", "حشد الدعم"],
  "leadership.handling-conflict": ["conflict", "dispute", "escalations", "نزاع", "خلافات", "تصعيد"],
  "management.planning-prioritisation": ["planning", "plan", "schedule", "prioritis", "prioritiz", "timeline", "تخطيط", "خطة", "جدولة", "أولويات"],
  "management.delegation": ["delegat", "تفويض"],
  "management.resource-allocation": ["budget", "budgeting", "resource allocation", "capex", "opex", "headcount", "ميزانية", "الموازنة", "موازنة", "توزيع الموارد"],
  "management.performance-management": ["performance review", "appraisal", "kpi", "performance management", "تقييم الأداء", "مؤشرات الأداء", "إدارة الأداء"],
  "management.follow-through": ["delivered", "on time", "rollout", "rolled out", "go-live", "implementation", "سلمت", "في الوقت المحدد", "تنفيذ", "إطلاق"],
  "communication.written-communication": ["report", "reports", "reporting", "documentation", "wrote", "memo", "تقارير", "تقرير", "توثيق", "كتابة"],
  "communication.persuasion": ["negotiat", "pitch", "persuad", "closed deals", "تفاوض", "إقناع", "صفقات"],
  "communication.adapting-to-audience": ["presented to", "board presentation", "executive committee", "briefed", "عرضت على", "مجلس الإدارة", "اللجنة التنفيذية"],
  "communication.difficult-conversations": ["difficult conversation", "hard conversation", "performance issue", "محادثات صعبة"],
  "collaboration.stakeholder-management": ["stakeholder", "business partner", "client relationship", "account management", "أصحاب المصلحة", "شركاء العمل", "علاقات العملاء"],
  "collaboration.team-orientation": ["collaborated", "teamwork", "joint", "تعاون", "عمل جماعي"],
  "critical-thinking.quantitative-reasoning": ["analysis", "analytics", "forecast", "forecasting", "modelling", "modeling", "financial model", "variance", "statistics", "data", "تحليل", "التحليل", "توقعات", "التنبؤ", "نمذجة", "انحرافات", "بيانات", "إحصاء"],
  "critical-thinking.root-cause-analysis": ["root cause", "investigat", "troubleshoot", "diagnos", "السبب الجذري", "تحقيق", "تشخيص"],
  "critical-thinking.evaluating-evidence": ["research", "due diligence", "evaluat", "assessment of", "بحث", "العناية الواجبة", "تقييم"],
  "judgment.risk-calibration": ["risk", "compliance", "controls", "audit", "مخاطر", "امتثال", "الرقابة", "تدقيق"],
  "judgment.trade-off-reasoning": ["trade-off", "tradeoff", "cost-benefit", "business case", "مفاضلة", "دراسة جدوى", "حالة عمل"],
  "judgment.ethical-judgment": ["ethics", "integrity", "governance", "أخلاقيات", "حوكمة", "نزاهة"],
  "product-thinking.user-empathy": ["user research", "customer interviews", "customer insight", "ux research", "أبحاث المستخدم", "مقابلات العملاء"],
  "product-thinking.solution-design": ["designed", "architected", "solution design", "صممت", "تصميم الحلول"],
  "product-thinking.feature-prioritisation": ["backlog", "product roadmap", "feature", "المزايا", "قائمة المهام"],
  "product-thinking.problem-framing": ["problem statement", "discovery", "تحديد المشكلة"],
  "adaptability.learning-speed": ["learned", "self-taught", "new system", "transition", "migration", "تعلمت", "نظام جديد", "انتقال"],
  "adaptability.composure-under-pressure": ["crisis", "deadline", "high-pressure", "أزمة", "ضغط"],
  "technical.applying-knowledge": ["implemented", "built", "developed", "configured", "طبقت", "بنيت", "طورت"],
  "technical.problem-diagnosis": ["debug", "incident", "outage", "fix", "أعطال", "إصلاح"],
};

const STOP = new Set([
  "and", "the", "for", "with", "skills", "skill", "knowledge", "management", "working", "using", "core", "applied", "basic", "advanced", "role",
  "في", "من", "على", "إلى", "مع", "عن", "مهارات", "مهارة", "إدارة", "معرفة",
]);

/** Distinctive words of a skill name ("Financial forecasting and variance analysis" → forecasting, variance, financial, analysis). */
export function nameWords(name: string): string[] {
  return normalize(name)
    .split(/[^\p{L}\p{N}+#]+/u)
    .filter((w) => w.length >= 4 && !STOP.has(w));
}

export interface RoleSkill {
  key: string;
  name: string;
}

export function skillsInText(text: string, roleSkills: RoleSkill[]): string[] {
  const out: string[] = [];
  const keys = new Set(roleSkills.map((s) => s.key));
  for (const s of roleSkills) {
    const words = FRAMEWORK_WORDS[s.key];
    if (words) {
      if (words.some((w) => has(text, w))) out.push(s.key);
      continue;
    }
    // A role-specific skill: two distinctive words of its name, one long one ("forecasting"),
    // or the only word it has.
    const nw = nameWords(s.name);
    const hits = nw.filter((w) => has(text, w));
    if (hits.length >= Math.min(2, nw.length) && hits.length > 0) out.push(s.key);
    else if (hits.some((w) => w.length >= 9)) out.push(s.key);
  }
  // Role-specific skills first: they are what the role is about.
  return out.filter((k) => keys.has(k)).sort((a, b) => Number(a in FRAMEWORK_WORDS) - Number(b in FRAMEWORK_WORDS)).slice(0, 3);
}
