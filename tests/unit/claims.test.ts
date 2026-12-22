import { describe, expect, it } from "vitest";
import { itemContentSchema, itemHiddenSchema } from "@/lib/assessment/item-schema";
import {
  accountStatus,
  analyseAccountOffline,
  impliedChange,
  capabilityStatus,
  claimProbe,
  followUpFor,
  metricsIn,
  readClaimsOffline,
  redactIdentity,
  roleIn,
  selectClaims,
  statusText,
  STATUS_TEXT,
  topicOf,
  type Claim,
} from "@/lib/claims";

const CV = `Rana Khalid
rana.k@example.com | +966 55 123 4567 | linkedin.com/in/rana-k
Nationality: Jordanian
Date of birth: 12/03/1991

Professional summary
Finance professional with 9 years of experience in FP&A and accounting.

Experience
Senior Financial Analyst, Al-Rawabi Retail, Riyadh | 2019 – Present
- Led a team of 4 analysts preparing the monthly management pack.
- Managed a SAR 85M annual opex budget across 40 stores.
- Reduced month-end close from 8 to 5 days by automating reconciliations with Power Query.
- Built a driver-based forecasting model for store labour costs.
Accountant, Petra Logistics, Amman | 2015 – 2019
- Supported the year-end audit and prepared reconciliations.

Education
B.Sc. Accounting, Yarmouk University, 2015

Certifications
CMA, 2020

Skills
Advanced Excel, Power BI, IFRS 16, Financial forecasting, Stakeholder management`;

const ROLE_SKILLS = [
  { key: "fpa.forecasting", name: "Financial forecasting and variance analysis" },
  { key: "fpa.budgeting", name: "Budget planning and control" },
  { key: "collaboration.stakeholder-management", name: "Stakeholder management" },
  { key: "management.resource-allocation", name: "Resource allocation" },
  { key: "leadership.developing-others", name: "Developing others" },
  { key: "critical-thinking.quantitative-reasoning", name: "Quantitative reasoning" },
];

const NOW = new Date("2026-12-01T00:00:00Z");
const read = (cv = CV) => readClaimsOffline(redactIdentity(cv).text, { roleSkills: ROLE_SKILLS, now: NOW });
const byQuote = (claims: Claim[], part: string) => claims.find((c) => c.quote.includes(part));

describe("identity redaction", () => {
  it("removes contact details, the name line and personal fields", () => {
    const r = redactIdentity(CV);
    expect(r.text).not.toContain("Rana Khalid");
    expect(r.text).not.toContain("rana.k@example.com");
    expect(r.text).not.toContain("123 4567");
    expect(r.text).not.toContain("Jordanian");
    expect(r.text).not.toContain("12/03/1991");
    expect(r.removed).toEqual(expect.arrayContaining(["email", "link", "name", "personal_field", "phone"]));
  });

  it("keeps year ranges, amounts and the work itself", () => {
    const r = redactIdentity(CV);
    expect(r.text).toContain("2019 – Present");
    expect(r.text).toContain("2015 – 2019");
    expect(r.text).toContain("SAR 85M");
    expect(r.text).toContain("Reduced month-end close from 8 to 5 days");
  });

  it("handles Arabic labels and bare personal words", () => {
    const r = redactIdentity("الاسم: ريم سالم\nالجنسية: أردنية\nمتزوجة\nمديرة مالية، 2018 - 2024");
    expect(r.text).not.toContain("ريم سالم");
    expect(r.text).not.toContain("أردنية");
    expect(r.text).not.toContain("متزوجة");
    expect(r.text).toContain("2018 - 2024");
  });
});

describe("metrics and roles", () => {
  it("reads currency, people, time and percent", () => {
    const m = metricsIn("Managed a SAR 85M budget, a team of 12 people, cut close by 40% in 6 months");
    expect(m.find((x) => x.unit === "currency")).toMatchObject({ value: 85e6, currency: "SAR" });
    expect(m.find((x) => x.unit === "people")?.value).toBe(12);
    expect(m.find((x) => x.unit === "percent")?.value).toBe(40);
    expect(m.find((x) => x.unit === "time")?.value).toBe(180);
  });

  it("ignores bare years and reads Arabic-Indic digits", () => {
    expect(metricsIn("Joined in 2019")).toEqual([]);
    expect(metricsIn("خفضت التكاليف بنسبة ١٥٪")[0]).toMatchObject({ unit: "percent", value: 15 });
  });

  it("takes the first role verb", () => {
    expect(roleIn("Led a team of 4 analysts").role).toBe("led");
    expect(roleIn("Supported the year-end audit").role).toBe("supported");
    expect(roleIn("ساهمت في إعداد الموازنة").role).toBe("contributed");
  });
});

describe("offline CV reader", () => {
  const claims = read();

  it("types each line", () => {
    expect(byQuote(claims, "Led a team of 4")).toMatchObject({ band: "SCOPE", roleInClaim: "led", teamSize: 4, recency: "current" });
    expect(byQuote(claims, "SAR 85M")).toMatchObject({ band: "SCOPE" });
    expect(byQuote(claims, "SAR 85M")!.metrics.some((m) => m.unit === "currency" && m.value === 85e6)).toBe(true);
    expect(byQuote(claims, "Reduced month-end close")).toMatchObject({ band: "OUTCOME", kind: "achievement", evidenceStrength: 3 });
    expect(byQuote(claims, "Senior Financial Analyst")).toMatchObject({ band: "FACT", kind: "employment" });
    expect(byQuote(claims, "B.Sc. Accounting")).toMatchObject({ band: "FACT", kind: "credential" });
    expect(byQuote(claims, "CMA")).toMatchObject({ band: "FACT", kind: "credential" });
    expect(byQuote(claims, "Supported the year-end audit")).toMatchObject({ roleInClaim: "supported", recency: "older" });
  });

  it("turns a skills list into one claim per role skill", () => {
    const skills = claims.filter((c) => c.kind === "skill");
    expect(skills.map((c) => c.skills[0])).toEqual(expect.arrayContaining(["fpa.forecasting", "collaboration.stakeholder-management"]));
    expect(new Set(skills.map((c) => c.skills[0])).size).toBe(skills.length);
  });

  it("keeps every quote verbatim and placed in the CV", () => {
    const text = redactIdentity(CV).text;
    for (const c of claims) {
      expect(text).toContain(c.quote);
      if (c.start !== null) expect(text.slice(c.start, c.end!)).toBe(c.quote);
    }
  });

  it("never turns identity details into claims", () => {
    expect(claims.some((c) => /Jordanian|example\.com|1991/.test(c.quote))).toBe(false);
  });

  it("reads an Arabic CV", () => {
    const ar = readClaimsOffline(
      `الخبرات\nمديرة مالية، شركة الريادة | 2020 - حتى الآن\n- قدت فريقاً من 6 محللين لإعداد الموازنة السنوية.\n- خفضت مدة الإقفال الشهري من 10 إلى 6 أيام.\nالتعليم\nبكالوريوس محاسبة، الجامعة الأردنية، 2012`,
      { roleSkills: ROLE_SKILLS, now: NOW },
    );
    expect(ar.find((c) => c.quote.includes("قدت"))).toMatchObject({ roleInClaim: "led", teamSize: 6 });
    expect(ar.find((c) => c.quote.includes("خفضت"))).toMatchObject({ band: "OUTCOME" });
    expect(ar.find((c) => c.quote.includes("بكالوريوس"))).toMatchObject({ band: "FACT", kind: "credential" });
  });
});

describe("topics never give the figures away", () => {
  it("strips numbers and results", () => {
    const t = topicOf("Reduced month-end close from 8 to 5 days by automating reconciliations with Power Query.");
    expect(t).not.toMatch(/\d/);
    expect(t).toContain("month-end close");
    expect(topicOf("Managed a SAR 85M annual opex budget across 40 stores.")).not.toMatch(/85|40/);
  });

  it("keeps a team size readable without the number", () => {
    expect(topicOf("- Led a team of 12 warehouse staff across two shifts.")).toBe("Led a team of warehouse staff across two shifts.");
    expect(topicOf("Managed a team of 8 people")).toBe("Managed a team");
    const ar = topicOf("قدت فريقًا من 12 موظفًا في المستودع");
    expect(ar).not.toMatch(/\d|ًا ًا|\sًا/);
    expect(ar).toContain("في المستودع");
  });
});

describe("choosing what to test", () => {
  it("picks the most relevant capability and account claims, and keeps facts aside", () => {
    const claims = read();
    const importance = (k: string) => (k.startsWith("fpa.") ? 1 : 0.4);
    const s = selectClaims(claims, importance);
    expect(s.accounts.length).toBeGreaterThanOrEqual(2);
    expect(s.accounts.length).toBeLessThanOrEqual(3);
    expect(s.accounts.every((c) => c.band === "SCOPE" || c.band === "OUTCOME")).toBe(true);
    expect(s.capability.every((c) => c.band === "CAPABILITY" && c.skills.length > 0)).toBe(true);
    expect(s.facts.every((c) => c.band === "FACT")).toBe(true);
    expect(s.focusSkills).toContain("fpa.forecasting");
  });
});

describe("statuses", () => {
  const claim = { skills: ["fpa.forecasting"], claimedLevel: 4 };

  it("needs two items on the skill before saying anything", () => {
    expect(capabilityStatus(claim, { "fpa.forecasting": { mean: 4.2, distinctItems: 1 } }).status).toBe("NOT_COVERED");
    expect(capabilityStatus(claim, {}).status).toBe("NOT_COVERED");
  });

  it("is shown within half a level, partly within a level and a quarter", () => {
    expect(capabilityStatus(claim, { "fpa.forecasting": { mean: 3.6, distinctItems: 2 } }).status).toBe("SHOWN");
    expect(capabilityStatus(claim, { "fpa.forecasting": { mean: 3.0, distinctItems: 3 } }).status).toBe("PARTLY_SHOWN");
    expect(capabilityStatus(claim, { "fpa.forecasting": { mean: 2.4, distinctItems: 3 } }).status).toBe("NOT_SHOWN");
  });

  const close = read().find((c) => c.quote.includes("Reduced month-end close"))!;
  const team = read().find((c) => c.quote.includes("Led a team of 4"))!;

  it("calls a specific, matching account consistent", () => {
    const text =
      "Before, the close took 8 working days because reconciliations were manual in Excel. I built Power Query templates for the bank and intercompany reconciliations. My manager agreed the new cut-off. Within two quarters we closed in 5 days.";
    expect(accountStatus(close, analyseAccountOffline(text), true).status).toBe("ACCOUNT_CONSISTENT");
  });

  it("says when an account has little checkable detail", () => {
    expect(accountStatus(close, analyseAccountOffline("It went well and everyone was happy with the improvements."), true).status).toBe("ACCOUNT_LITTLE_DETAIL");
  });

  it("never calls an account consistent when it leaves out the CV line's figure", () => {
    const budget = read("Experience\nOperations Supervisor, Amman Logistics | 2019 - 2024\n- Managed a JOD 400,000 annual operations budget.").find((c) => c.quote.includes("400,000"))!;
    const about = (extra: string) =>
      accountStatus(budget, analyseAccountOffline(`When I started an order took about 5 days. I mapped the picking route myself over two weeks. My manager approved the change. ${extra}`), true);
    const silent = about("By the end it took about 3.5 days.");
    expect(silent.status).toBe("ACCOUNT_LITTLE_DETAIL");
    expect(silent.detail.unmentioned?.[0]).toContain("400,000");
    expect(statusText(silent, "employer", "en")).toMatch(/^The answer didn't mention “.*400,000.*”, so nothing supports this line yet$/);
    expect(statusText(silent, "employer", "ar")).toContain("400,000");
    const said = about("The budget I ran was JOD 390,000 a year.");
    expect(said.status).toBe("ACCOUNT_CONSISTENT");
    expect(said.detail.unmentioned).toBeUndefined();
  });

  it("checks a team's size even when the CV words it as \"12 warehouse staff\"", () => {
    const line = (l: string) => read(`Experience\nOperations Supervisor, Amman Logistics | 2019 - 2024\n- ${l}`).find((c) => c.quote.includes("12"))!;
    const about = (claim: ReturnType<typeof line>, size: string) =>
      accountStatus(claim, analyseAccountOffline(`When I started an order took about 5 days. I mapped the picking route myself. My manager approved the change. ${size}`), true);
    const en = line("Led a team of 12 warehouse staff across two shifts.");
    expect(about(en, "").status).toBe("ACCOUNT_LITTLE_DETAIL");
    expect(statusText(about(en, ""), "employer", "en")).toMatch(/didn't mention “12/);
    expect(about(en, "I ran a team of 12 on two shifts.").status).toBe("ACCOUNT_CONSISTENT");
    expect(about(en, "There were 4 people in my team.").status).toBe("WORTH_CLARIFYING");
    expect(about(line("قدت فريقًا من 12 موظفًا في المستودع على ورديتين."), "").status).toBe("ACCOUNT_LITTLE_DETAIL");
  });

  it("lists differences in figures without judging them", () => {
    const r = accountStatus(team, analyseAccountOffline("I ran the pack with 12 people in the team, and I set the timetable."), true);
    expect(r.status).toBe("WORTH_CLARIFYING");
    expect(r.detail.differences?.[0]?.cvSays).toContain("4");
  });

  it("lists a difference in the part played", () => {
    const r = accountStatus(team, analyseAccountOffline("I mainly helped my manager, who led the team, by preparing the data."), true);
    expect(r.status).toBe("WORTH_CLARIFYING");
  });

  it("is not covered when there is no answer", () => {
    expect(accountStatus(close, null, false).status).toBe("NOT_COVERED");
  });

  it("has a fixed wording in both languages for every status", () => {
    for (const s of Object.values(STATUS_TEXT)) {
      expect(s.employer.en.length).toBeGreaterThan(5);
      expect(s.employer.ar).toMatch(/[؀-ۿ]/);
      expect(s.person.ar).toMatch(/[؀-ۿ]/);
    }
    expect(STATUS_TEXT.NOT_SHOWN.employer.en).toContain("does not mean the claim is untrue");
  });
});

describe("your work in your words", () => {
  it("is a valid item in both languages, without the claim's figures", () => {
    const close = read().find((c) => c.quote.includes("Reduced month-end close"))!;
    for (const locale of ["en", "ar"] as const) {
      const p = claimProbe(close, locale);
      expect(itemContentSchema.safeParse(p.content).success).toBe(true);
      expect(itemHiddenSchema.safeParse(p.hidden).success).toBe(true);
      expect(p.content.scenario).not.toMatch(/\b8\b|\b5 days/);
    }
    expect(followUpFor(close)).toBe("rebuild");
  });
});

describe("a CV percentage against the account's own figures", () => {
  const claim = { metrics: [{ value: 30, unit: "percent" as const, currency: null, raw: "30%" }], roleInClaim: "owned" as const, quote: "Reduced order fulfilment time by 30% in 2022.", teamSize: null };
  const account = (after: number) =>
    analyseAccountOffline(`When I started an order took about 5 days from picking to dispatch. I redesigned the picking route myself with the shift leads. By the end of 2022 it took about ${after} days.`);

  it("agrees when the start and end figures give the same change", () => {
    expect(impliedChange(account(3.5).numbers)?.percent).toBe(30);
    expect(accountStatus(claim, account(3.5), true).status).not.toBe("WORTH_CLARIFYING");
  });

  it("is worth asking about when they imply a different change, and says by how much", () => {
    const r = accountStatus(claim, account(4.5), true);
    expect(r.status).toBe("WORTH_CLARIFYING");
    expect(r.detail.differences?.[0]).toMatchObject({ cvSays: "30%", implied: 10 });
  });

  it("does not pair figures of very different size", () => {
    expect(impliedChange(analyseAccountOffline("The team grew from 4 people to 60 people over that time.").numbers)).toBeNull();
  });
});

describe("a labelled skills line", () => {
  it("is read as skills even when it sits under Education", () => {
    const claims = read("Education\nBSc Finance, University of Jordan, 2015\n\nSkills: financial forecasting, stakeholder management");
    expect(claims.find((c) => c.band === "FACT")?.quote).toBe("BSc Finance, University of Jordan, 2015");
    expect(claims.filter((c) => c.kind === "skill").map((c) => c.skills[0])).toContain("collaboration.stakeholder-management");
  });
});
