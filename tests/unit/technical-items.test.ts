import { describe, expect, it } from "vitest";
import { offlineScore } from "@/lib/ai/offline/scorer";
import { buildRoleProfile, createModel, selectNextTarget } from "@/lib/engine";
import { ROLE_FAMILIES } from "@/lib/framework/role-families";
import { BANK, WORLDS } from "@/lib/itembank";
import { ITEMS as MORE } from "@/lib/itembank/items/technical-more";
import { resolveBankItem } from "@/lib/itembank/resolve";
import { HOME_WORLD, SETTINGS, fitsWorld } from "@/lib/itembank/settings";
import type { BankItem } from "@/lib/assessment/item-schema";
import type { TableMaterial } from "@/lib/assessment/materials";

const get = (id: string) => MORE.find((i) => i.id === id)!;
const table = (item: BankItem, id: string, lang: "en" | "ar" = "en") => item.content[lang].materials.find((m) => m.id === id) as TableMaterial;
/** Column `key` of a table, top to bottom, as numbers. */
const col = (t: TableMaterial, key: string) => t.rows.map((r) => Number(r[key]));
const sum = (ns: number[]) => ns.reduce((a, b) => a + b, 0);
const fmt = (n: number) => n.toLocaleString("en-US");
/** The scorer's notes must quote this figure, so a changed table can't leave an old number behind. */
function quoted(item: BankItem, ...figures: (number | string)[]) {
  const notes = JSON.stringify({ rubric: item.hidden.en.rubric, detail: item.hidden.en.embeddedDetail?.description, strong: item.hidden.en.strongIndicators.map((s) => s.text) });
  for (const f of figures) expect(notes, `${item.id} should mention ${f}`).toMatch(new RegExp(`(^|[^\\d,.])${typeof f === "number" ? fmt(f) : f}(?![\\d]|,\\d)`));
}

const LATIN = /[a-z]/i;
const ARABIC = /[\u0600-\u06FF]/;

describe("technical work samples", () => {
  const own = (family: string) => BANK.filter((i) => i.type === "TECHNICAL_TASK" && i.roleFamilies.includes(family));

  it("gives every role family at least two of its own, both at home in its usual company", () => {
    for (const f of ROLE_FAMILIES) {
      expect(own(f.key).length, f.key).toBeGreaterThanOrEqual(2);
      if (own(f.key).some((i) => MORE.includes(i))) for (const i of own(f.key)) expect(fitsWorld(i.id, HOME_WORLD[f.key]), `${i.id} in ${HOME_WORLD[f.key]}`).toBe(true);
    }
  });

  it("opens an assessment with a work sample from the person's own profession", () => {
    for (const f of ROLE_FAMILIES) {
      const role = buildRoleProfile({ domainWeights: f.domainWeights, technicalSkills: f.technicalSkills.map((t) => t.key), importance: [], seniority: "mid" });
      const target = selectNextTarget(createModel(role), role, { totalMinutes: 50, elapsedMinutes: 0 })!;
      expect(target.itemType).toBe("TECHNICAL_TASK");
      // The usual company for everyone; the six families added here open with their own in every company.
      const added = MORE.some((i) => i.roleFamilies.includes(f.key));
      for (const worldId of [null, ...(added ? WORLDS.map((w) => w.id) : [HOME_WORLD[f.key]!])]) {
        const item = resolveBankItem(target, { usedIds: new Set(), roleFamily: f.key, worldId })!;
        expect(item.type, `${f.key} in ${worldId}`).toBe("TECHNICAL_TASK");
        expect(item.roleFamilies, `${f.key} in ${worldId}`).toContain(f.key);
        if (MORE.includes(item)) expect(fitsWorld(item.id, worldId), `${item.id} in ${worldId}`).toBe(true);
      }
    }
  });

  it("never needs a company of its own", () => {
    for (const i of MORE) expect(SETTINGS[i.id]?.own, i.id).toBeUndefined();
  });
});

describe("the twelve added work samples", () => {
  it("has two per family: one at difficulty 3, one at 4", () => {
    expect(MORE.length).toBe(12);
    for (const f of ["design", "marketing", "people-hr", "customer-success", "project-management", "general-management"])
      expect(MORE.filter((i) => i.roleFamilies.includes(f)).map((i) => i.difficulty), f).toEqual([3, 4]);
  });

  it("is complete: short scenario, 2–3 materials, probe, twist, anchors for all that is scored", () => {
    for (const i of MORE) {
      expect(i.content.en.scenario.split(/\s+/).length, i.id).toBeLessThanOrEqual(150);
      expect(i.minutes, i.id).toBeLessThanOrEqual(8);
      for (const c of [i.content.en, i.content.ar]) {
        expect(c.materials.length, i.id).toBeGreaterThanOrEqual(2);
        expect(c.materials.length, i.id).toBeLessThanOrEqual(3);
        expect(c.probe && c.twist?.change, i.id).toBeTruthy();
      }
      const h = i.hidden.en;
      const anchored = new Set(h.rubric.map((r) => r.competencyKey));
      for (const k of [...i.targets, ...h.probeTargets!, ...h.twistTargets!]) expect(anchored.has(k), `${i.id}: no anchors for ${k}`).toBe(true);
      // Every skill that is scored has at least one sign of a strong answer.
      for (const k of anchored) expect(h.strongIndicators.some((s) => s.competencyKey === k), `${i.id}: no indicator for ${k}`).toBe(true);
      expect(i.targets.slice(0, 2).every((k) => k.startsWith("technical.")) && !i.targets[2]!.startsWith("technical."), i.id).toBe(true);
      expect(h.strongIndicators.length, i.id).toBeGreaterThanOrEqual(4);
      expect(h.strongIndicators.length, i.id).toBeLessThanOrEqual(6);
      expect(h.redFlags.length, i.id).toBeGreaterThanOrEqual(3);
      expect(h.redFlags.length, i.id).toBeLessThanOrEqual(5);
    }
  });

  it("hides one decisive detail and can be scored in both languages", () => {
    for (const i of MORE) {
      const h = i.hidden.en;
      expect(h.embeddedDetail, i.id).toBeTruthy();
      for (const s of [h.embeddedDetail!, ...h.strongIndicators, ...h.redFlags]) {
        const name = `${i.id}: ${"text" in s ? s.text : "embedded detail"}`;
        expect(s.keywords.some((k) => LATIN.test(k) && !ARABIC.test(k)), `${name}: no English keyword`).toBe(true);
        expect(s.keywords.some((k) => ARABIC.test(k)), `${name}: no Arabic keyword`).toBe(true);
      }
    }
  });

  it("shows the same figures in English and Arabic", () => {
    for (const i of MORE)
      i.content.en.materials.forEach((m, n) => {
        const other = i.content.ar.materials[n]!;
        expect(other.id).toBe(m.id);
        const numbers = (x: typeof m) => ("rows" in x ? x.rows : "data" in x ? x.data : []).map((r) => Object.fromEntries(Object.entries(r).filter(([, v]) => typeof v === "number")));
        expect(numbers(other), `${i.id} ${m.id}`).toEqual(numbers(m));
      });
  });

  it("follows the Arabic house style", () => {
    for (const i of MORE) {
      const text = JSON.stringify(i.content.ar);
      expect(text, `${i.id}: Latin digits only`).not.toMatch(/[٠-٩]/);
      expect(text, `${i.id}: % not ٪`).not.toContain("٪");
      expect(text, `${i.id}: Arabic punctuation`).not.toMatch(/[\u0600-\u06FF]\s*[,;?]/);
      expect(text, `${i.id}: tanween before the alef`).not.toMatch(/اً/);
    }
  });
});

describe("the arithmetic behind each work sample", () => {
  it("tech-des-01: most people tapped Confirm and got nothing", () => {
    const item = get("tech-des-01-the-grey-button");
    const t = table(item, "funnel");
    const [arrived, tapped, moved] = [col(t, "arrived"), col(t, "tapped"), col(t, "moved")];
    for (let i = 0; i < 3; i++) expect(arrived[i + 1]).toBe(moved[i]);
    t.rows.forEach((_, i) => expect(tapped[i]! <= arrived[i]! && moved[i]! <= tapped[i]!).toBe(true));
    const failed = tapped[3]! - moved[3]!;
    const never = arrived[3]! - tapped[3]!;
    expect([failed, never, Math.round((moved[3]! / tapped[3]!) * 100), Math.round(failed / never)]).toEqual([2070, 230, 53, 9]);
    quoted(item, tapped[3]!, failed, never, "53%");
  });

  it("tech-des-02: the ratios are those of the colours, and the tag takes 8.5 days", () => {
    const item = get("tech-des-02-the-new-orange");
    const light = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
    };
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
      return (hi! + 0.05) / (lo! + 0.05);
    };
    for (const r of table(item, "contrast").rows) {
      const [a, b] = String(r.codes).match(/#[0-9A-F]{6}/g)!;
      expect(`${ratio(a!, b!).toFixed(1)}:1`).toBe(r.ratio);
    }
    const rows = table(item, "components").rows;
    const tag = Number(rows[4]!.screens) * 0.25;
    expect(tag).toBe(8.5);
    expect(tag).toBeGreaterThan(3);
    expect(2 * 0.5).toBeLessThanOrEqual(3); // button and links
    quoted(item, "8\\.5", "4\\.9:1");
  });

  it("tech-mkt-01: with video off, the North lost 150 customers a week, each worth more than the 60 they cost", () => {
    const item = get("tech-mkt-01-ten-per-customer");
    const c = table(item, "channels");
    const spend = col(c, "spend");
    const won = col(c, "customers");
    c.rows.forEach((r, i) => expect(spend[i]! / won[i]!).toBe(r.cost));
    expect(sum(spend)).toBe(127000);
    const [before, after] = [col(table(item, "regions"), "before"), col(table(item, "regions"), "after")];
    expect((after[0]! + after[2]!) * 4).toBe(sum(won)); // both regions together are the channel report
    expect((after[1]! + after[3]!) * 4).toBe(won[0]);
    const lost = before[0]! - after[0]!;
    expect([lost, before[1]! - after[1]!, before[2]! - after[2]!, 9000 / lost]).toEqual([150, 120, 0, 60]);
    expect(9000 / lost).toBeLessThan(90);
    quoted(item, 150, 120, "60 each");
  });

  it("tech-mkt-02: 3 to 4 hours for everyone, and 800 against 500 for a customer who uses the service", () => {
    const item = get("tech-mkt-02-forty-percent");
    const p = table(item, "pilot");
    const saved = p.rows.map((r) => Number(r.before) - Number(r.after));
    expect(saved).toEqual([4, 3, 4]);
    expect(p.rows.map((r, i) => Math.round((saved[i]! / Number(r.before)) * 100))).toEqual([40, 15, 10]);
    const finish = p.rows.map((r) => Number(r.finished) / Number(r.joined));
    const plan = table(item, "plan").rows;
    for (const r of plan) expect(Number(r.budget) / Number(r.cost)).toBe(r.signups);
    const real = plan.map((r, i) => Number(r.cost) / finish[i]!);
    expect(real.map(Math.round)).toEqual([800, 500]);
    expect(Number(plan[0]!.budget) / sum(col(table(item, "plan"), "budget"))).toBe(0.7);
    // The twist: set-up done for them turns the split back.
    expect(Number(plan[0]!.cost) + 150).toBeLessThan(real[1]!);
    quoted(item, 800, 500, "10 of 80", "18 of 30", "7 of 8");
  });

  it("tech-hr-01: Team A's rate is the new starters', Team C's is its own", () => {
    const item = get("tech-hr-01-one-in-four");
    const rows = table(item, "leavers").rows;
    for (const r of rows) {
      expect(Number(r.early) + Number(r.middle) + Number(r.late)).toBe(r.total);
      expect(`${Math.round((Number(r.total) / Number(r.staff)) * 100)}%`).toBe(r.rate);
    }
    for (const k of ["staff", "early", "middle", "late", "total"]) expect(sum(rows.slice(0, 3).map((r) => Number(r[k])))).toBe(rows[3]![k]);
    const exits = table(item, "exits");
    expect([sum(col(exits, "starters")), sum(col(exits, "teamc")), sum(col(exits, "others"))]).toEqual([14, 9, 7]);
    const pay = exits.rows[2]!;
    expect(Number(pay.starters) + Number(pay.teamc) + Number(pay.others)).toBe(6);
    // 28 starters, 6 months each, are 14 people on average: 26 of Team A's 40 are settled.
    expect(Number(rows[0]!.staff) - 28 / 2).toBe(26);
    expect(Number(rows[0]!.middle) + Number(rows[0]!.late)).toBe(2);
    quoted(item, "14 of 28", "2 of 26", "6 of 30", "9 of 30", "14 of its 16");
  });

  it("tech-hr-02: 5,400 costs 36,000 a year in raises, and the notice misses the start by 7 weeks", () => {
    const item = get("tech-hr-02-above-the-band");
    const [a, b] = table(item, "panel").rows;
    for (const r of [a!, b!]) {
      const s = String(r.scores).split(", ").map(Number);
      expect(Math.round((sum(s) / s.length) * 10) / 10).toBe(r.average);
    }
    const team = table(item, "team-pay").rows;
    const raises = team.filter((r) => Number(r.years) >= Number(a!.years)).map((r) => Number(a!.asks) - Number(r.pay));
    expect(raises.length).toBe(4);
    expect([sum(raises), sum(raises) * 12]).toEqual([3000, 36000]);
    const same = team.find((r) => r.years === a!.years)!;
    expect(Number(a!.asks) - Number(same.pay)).toBe(1000);
    expect(Number(a!.asks) - Math.max(...team.map((r) => Number(r.pay)))).toBe(500);
    const late = Math.round((3 * 52) / 12) - 6;
    expect([late, late * 3000]).toEqual([7, 21000]);
    quoted(item, 36000, 3000, 1000, 21000, "7 weeks");
  });

  it("tech-cs-01: the school network has 12 days left, and 30 days' notice turns the order around", () => {
    const item = get("tech-cs-01-the-loudest-account");
    const days = col(table(item, "contracts"), "days");
    const left = (notice: number) => days.map((d) => d - notice);
    expect(left(60)).toEqual([50, -15, 12, 130]);
    expect(left(30)).toEqual([80, 15, 42, 160]);
    const chart = item.content.en.materials.find((m) => m.kind === "chart")!;
    const last = chart.data.at(-1)!;
    expect([last.client, last.restaurants, last.schools]).toEqual([124, 52, 61]);
    quoted(item, "12 days", "15 days ago", "24%", "15 days left");
  });

  it("tech-cs-02: 86 points rest on one person with 83% of the requests", () => {
    const item = get("tech-cs-02-a-green-score");
    const parts = table(item, "score").rows;
    for (const r of parts.slice(0, 4)) expect((parseInt(String(r.weight)) / 100) * Number(r.score)).toBe(r.points);
    expect(sum(parts.slice(0, 4).map((r) => Number(r.points)))).toBe(parts[4]!.points);
    const a = table(item, "activity");
    const all = sum(col(a, "requests"));
    const top = col(a, "requests")[0]!;
    expect([all, all - top, Math.round((top / all) * 100)]).toEqual([650, 110, 83]);
    expect([sum(col(a, "active").slice(2)), sum(col(a, "trained").slice(2))]).toEqual([3, 34]);
    quoted(item, "540 of the 650", "110 requests", "3 of 34", "83%");
  });

  /** Finish day of each task of the office move, from durations, links and earliest starts. */
  function schedule(item: BankItem, days: Record<number, number> = {}, notBefore: Record<number, number> = {}) {
    const end: Record<number, number> = {};
    for (const r of table(item, "plan").rows) {
      const no = Number(r.no);
      const waits = String(r.after).match(/\d+/g)?.map(Number) ?? [];
      end[no] = Math.max(notBefore[no] ?? 0, ...waits.map((w) => end[w]!), 0) + (days[no] ?? Number(r.days));
    }
    return end;
  }

  it("tech-pj-01: the furniture has float, the network crew costs 4 days, and 5,600 wins them back", () => {
    const item = get("tech-pj-01-the-red-task");
    const crew = { 2: 24 };
    expect(schedule(item)[7]).toBe(55);
    const now = schedule(item, { 3: 15 }, crew);
    expect([now[3], now[4], now[7]]).toEqual([35, 46, 59]);
    // Express delivery changes nothing; 3 network days and 1 test day do.
    expect(schedule(item, { 3: 10 }, crew)[7]).toBe(59);
    expect(schedule(item, { 2: 9, 3: 15, 4: 9 }, crew)[7]).toBe(55);
    const fix = 3 * 1200 + 2000;
    expect([fix, (59 - 55) * 5000]).toEqual([5600, 20000]);
    // The twist: with 15 days of delay, only both measures together bring back day 55, and they're the cheapest way.
    const cost = (network: number, tests: number, express: boolean) =>
      network * 1200 + tests * 2000 + (express ? 9000 : 0) + Math.max(0, schedule(item, { 2: 12 - network, 3: 25 - (express ? 5 : 0), 4: 10 - tests }, crew)[7]! - 55) * 5000;
    const plans = [0, 1, 2, 3].flatMap((n) => [0, 1, 2].flatMap((t) => [true, false].map((e) => cost(n, t, e))));
    expect(Math.min(...plans)).toBe(fix + 9000);
    expect(cost(3, 1, true)).toBe(14600);
    quoted(item, fix, 20000, 14600, "day 59", "day 35");
  });

  it("tech-pj-02: 3 days of float are left, so the extra loses 12,000", () => {
    const item = get("tech-pj-02-one-more-change");
    const [one, two, three] = table(item, "changes").rows;
    const left = 8 - Number(one!.days) - Number(two!.days);
    const late = Number(three!.days) - left;
    const work = Number(three!.days) * 1500;
    expect([left, late, late * 4000]).toEqual([3, 5, 20000]);
    expect(Number(three!.price) - work).toBe(8000);
    expect(Number(three!.price) - work - late * 4000).toBe(-12000);
    quoted(item, work + late * 4000, 12000, 8000, "5 days late");
  });

  it("tech-gm-01: closing East takes the result from 390 to 190, not to 450", () => {
    const item = get("tech-gm-01-close-east");
    const t = table(item, "results");
    for (const k of ["north", "central", "east", "total"]) {
      const [revenue, direct, shared, result] = col(t, k);
      expect(revenue! - direct! - shared!).toBe(result);
      if (k !== "total") expect(revenue! * 0.2).toBe(shared);
    }
    for (const r of t.rows) expect(Number(r.north) + Number(r.central) + Number(r.east)).toBe(r.total);
    const [revenue, direct, , result] = col(t, "east");
    const total = Number(t.rows[3]!.total);
    const contribution = revenue! - direct!;
    expect([contribution, contribution + 90, result! + 90, Number(t.rows[3]!.north) - 90]).toEqual([140, 230, 30, 210]);
    expect(total - contribution + 30).toBe(280);
    const without = total - (contribution + 90) + 30;
    expect([without, total - without]).toEqual([190, 200]);
    // The twist: the sale costs 150 a year, so 900 is six years of it.
    expect(900 / (total - (total - contribution + 30 - 40))).toBe(6);
    quoted(item, 190, 280, 230, 210, "23%");
  });

  it("tech-gm-02: Project A now breaks the bank's limit, B now and A from Q4 doesn't and earns as much", () => {
    const item = get("tech-gm-02-five-hundred-in-the-bank");
    const f = table(item, "forecast");
    f.rows.forEach((r, i) => {
      expect(Number(r.open) + Number(r.operations) + Number(r.fixed)).toBe(r.close);
      if (i) expect(r.open).toBe(f.rows[i - 1]!.close);
    });
    const [a, b] = table(item, "projects").rows.map((r) => (n: number) => (n < 0 ? 0 : Number([r.q1, r.q2, r.q3][n] ?? r.later)));
    const effect = (p: (n: number) => number, start: number, until: number) => sum(Array.from({ length: until + 1 }, (_, q) => p(q - start)));
    const close = (add: (q: number) => number) => f.rows.map((r, q) => Number(r.close) + add(q));
    expect(close((q) => effect(a!, 0, q))).toEqual([410, 320, 20, 230]);
    expect(close((q) => effect(b!, 0, q))).toEqual([440, 510, 215, 395]);
    expect(close((q) => effect(b!, 0, q) + effect(a!, 3, q))).toEqual([440, 510, 215, 245]);
    // Three years are 12 quarters.
    expect([effect(a!, 0, 11), effect(b!, 0, 11) + effect(a!, 3, 11)]).toEqual([260, 265]);
    // The twist: the second payment two quarters later.
    const moved = (n: number) => a!(n) + (n === 1 ? 150 : n === 3 ? -150 : 0);
    expect(close((q) => effect(moved, 0, q))).toEqual([410, 470, 170, 230]);
    expect(sum(col(f, "operations").slice(0, 3)) * 0.1).toBe(26);
    quoted(item, "20 at the end of Q3", 215, 245, 265, 170, "26");
  });
});

/** Sample answers to the main stage: the reasoning the task asks for, and the popular wrong one. */
const ANSWERS: Record<string, { en: [strong: string, weak: string]; ar: [strong: string, weak: string] }> = {
  "tech-des-01-the-grey-button": {
    en: [
      "I'd hold back on the orange button, because people do find it. Of the 4,600 who reached the last step, 4,370 tapped Confirm. So 2,070 tapped it and still got no booking; only 230 never tapped. My sessions show why: everyone who failed had typed the number with a country code or with spaces, and the message about it is off the screen. The tester who called it grey said that after two taps. This week I'd release one thing: accept numbers in any common format. We can check the system log to confirm.",
      "Good point about the button. It is too small and people miss it, so let's make the button bigger and orange and keep it fixed at the bottom. As the tester said, it looks grey. I will send you the design today and we can also refresh the other pages to look more modern.",
    ],
    ar: [
      "أقترح ألا نغيّر الزر الآن، لأن الناس يجدونه: من بين 4,600 وصلوا إلى الخطوة الأخيرة ضغط 4,370 على «تأكيد». أي أن 2,070 ضغطوا ولم يحصلوا على حجز، و230 فقط لم يضغطوا أصلًا. والجلسات تبيّن السبب: كل من تعثّر كتب الرقم مع رمز الدولة أو بمسافات، ورسالة التنبيه خارج الشاشة. هذا الأسبوع نطلق تغييرًا واحدًا: قبول الأرقام بأي صيغة شائعة. ويمكننا التحقق من سجل النظام.",
      "أتفق معك، الزر صغير ولا يلفت النظر. سأجعل الزر برتقاليًا وكبيرًا ومثبتًا أسفل الشاشة، وسأرسل التصميم اليوم. كما قال المشارك فهو يبدو رماديًا، ويمكن أيضًا تحسين شكل بقية الصفحات.",
    ],
  },
  "tech-des-02-the-new-orange": {
    en: [
      "We go live on Monday, and the orange stays as printed. The agency is right only about large text and lines: at 28px the banner and the tab line pass with 3.2. The main button is 16px bold, which isn't large text, so it needs 4.5. We set its text in dark navy (4.9:1) and do the same for links, with an underline. That's two library changes, one day in total. The Urgent tag waits: it is built into 34 screens, so 8.5 days of work, and today's dark red is fine.",
      "The orange has a contrast problem, so I agree with you. We should darken the orange a little on all screens so that everything passes, and if that is not accepted we should postpone Monday. Accessibility is very important for our users and we must not take risks with it.",
    ],
    ar: [
      "نطلق يوم الاثنين والبرتقالي كما هو مطبوع. كلام الوكالة صحيح للنص الكبير والخطوط فقط: الترويسة تبقى والخط تحت التبويب يبقى. أما الزر فنصّه 16 بكسل عريض، وهذا ليس نصًا كبيرًا، فيحتاج إلى 4.5. نجعل نصّه كحليًا داكنًا (4.9:1) وكذلك الروابط مع خط تحتها، وهذا تعديلان في المكتبة أي يوم واحد. ووسم «عاجل» ينتظر لأنه معرّف في 34 شاشة ويحتاج إلى 8.5 أيام، والأحمر الحالي مقبول.",
      "أوافقك الرأي في أن اللون فيه مشكلة. أقترح تغميق البرتقالي قليلًا على كل الشاشات حتى يجتاز الفحص، وإن لم يُقبل ذلك نؤجّل الإطلاق. سهولة الوصول مهمة جدًا لمستخدمينا ولا يصح أن نجازف.",
    ],
  },
  "tech-mkt-01-ten-per-customer": {
    en: [
      "I wouldn't move the money. The report credits the last ad clicked, so own-name search collects people who already know us. Look at the North: there has been no video there for 4 weeks, and new customers fell from 750 to 600 a week, while the South stayed at 800. Own-name search in the North dropped from 400 to 280 on the same budget. So video costs us 9,000 for about 150 customers, 60 each, against a margin of 90. From the 1st: sign the North's video contract again and compare both regions for 4 weeks.",
      "Yes, the figures are clear. Own-name search costs 10 and video costs 80, so it's eight times cheaper. I confirm that we move the video budget to own-name search from the 1st. The North was weak because of the season, so it should come back by itself. We can also look at which ads get more clicks.",
    ],
    ar: [
      "لا أنصح بنقل الميزانية. التقرير ينسب العميل إلى آخر إعلان نقر عليه، والبحث باسم الشركة يجمع من يعرفوننا أصلًا. لننظر إلى الشمال: بقي 4 أسابيع دون فيديو فانخفض العملاء الجدد من 750 إلى 600 في الأسبوع، بينما بقي الجنوب عند 800، وانخفض البحث باسم الشركة هناك من 400 إلى 280 بالميزانية نفسها. أي أن الفيديو يكلّف 9,000 مقابل 150 عميلًا، نحو 60 لكل عميل، وهو أقل من الهامش. من أول الشهر نجدد عقد الفيديو في الشمال ونقارن المنطقتين.",
      "الأرقام واضحة: البحث باسم الشركة يكلّف 10 والفيديو 80، أي أنه أرخص 8 مرات. أوافق على النقل، ومن الأفضل أن ننقل ميزانية الفيديو كلها من أول الشهر. أما الشمال فقد تراجع بسبب الموسم وسيعود وحده.",
    ],
  },
  "tech-mkt-02-forty-percent": {
    en: [
      "I can't approve either yet. The 40% covers only the small customers who finished set-up, and that's 10 of 80. The other 70 saved nothing, so most readers wouldn't get it and even \"up to 40%\" would be misleading. What holds for all three groups is hours: people who finish set-up save 3 to 4 hours a week. That's my headline. The split follows from the same table: a small sign-up costs 100, but only one in eight ends up using the service, so 800 per real user against 500 for medium. I'd move most of the budget to medium businesses.",
      "The headline is strong and comes from our own pilot, so I approve the headline. To be safe, change it to \"up to 40%\" so that nobody can complain. Small businesses are the right audience since they have the cheapest sign-ups, so keep the 70% there. We should start as soon as possible and make the design attractive.",
    ],
    ar: [
      "لا أستطيع اعتماد العنوان ولا التوزيع الآن. نسبة 40% تخص العملاء الصغار الذين أكملوا الإعداد، وهم 10 من 80 فقط، أما الباقون فلم يوفّروا شيئًا، فالعنوان مضلل حتى مع كلمة «حتى». ما يصح للفئات الثلاث هو الساعات: من يكمل الإعداد يوفّر من 3 إلى 4 ساعات في الأسبوع، وهذا عنواني. والتوزيع يتغيّر للسبب نفسه: الاشتراك الصغير بـ100، لكن واحدًا من كل 8 يستخدم الخدمة، أي 800 لكل مستخدم فعلي مقابل 500 لكل عميل متوسط. لذلك أنقل معظم الميزانية إلى الشركات المتوسطة.",
      "العنوان قوي ومن تجربتنا نحن، لذلك أوافق على العنوان. وللاحتياط نكتب «حتى 40%» كي لا يشتكي أحد. الشركات الصغيرة هي الأنسب لأن اشتراكهم أرخص، فأوافق على التوزيع كما هو، ولنبدأ في أقرب وقت بتصميم جذاب.",
    ],
  },
  "tech-hr-01-one-in-four": {
    en: [
      "I don't support the rise for Team A yet, because the 40% isn't really about Team A. Every new starter spends the first six months there, and 14 of its 16 leavers are new people. The team that loses its own staff is Team C: 9 of 30, 8 of them after more than two years. These are two problems. New people leave because the shifts are not what they were told at the interview; Team C leaves because shifts change at short notice. Pay is the main reason for 6 of 30. First step this month: show applicants the real shift plan before they accept, and fix a 2-week notice for changes in Team C.",
      "You have my support. Team A is clearly the problem with 40%, and people leave when they are not paid enough, so approve the 5% now. The leader is to blame as well, and a new leader will motivate the team. I would also run an engagement survey and some team building to raise morale.",
    ],
    ar: [
      "لا أؤيد زيادة الفريق أ الآن، لأن نسبة 40% لا تخصه وحده: كل موظف جديد يقضي فيه أول 6 أشهر، و14 من أصل 16 مغادرًا هم من الجدد. الفريق الذي يخسر أهله فعلًا هو الفريق ج: غادره 9 من 30، 8 منهم بعد أكثر من سنتين. نحن أمام مشكلتين: الجدد يجدون مناوبات تختلف عمّا قيل لهم في مقابلة التوظيف، والفريق ج يعاني تغيير المناوبات في مهلة قصيرة. والراتب سبب 6 من 30 فقط. أبدأ هذا الشهر بعرض المناوبات الفعلية قبل قبول العرض، وبمهلة لا تقل عن أسبوعين لأي تغيير.",
      "أؤيد زيادة الرواتب، فالمشكلة واضحة في الفريق أ بنسبة 40%، والناس يغادرون إذا كان الراتب ضعيفًا. كما أن القائد هو السبب في رأيي ويجب استبدال القائد سريعًا. وأقترح أيضًا أنشطة ترفيهية واستبيان رضا من أجل رفع المعنويات.",
    ],
  },
  "tech-hr-02-above-the-band": {
    en: [
      "I can't approve 5,400. Candidate A has three months' notice, so the start would be about 7 weeks after the project begins, and the reason for an exception is gone. It would also be 1,000 more than Person 4, who has the same experience. If the four people with three years or more ask for the same, that's 3,000 a month or 36,000 a year. My recommendation is to offer candidate B 4,600 to 4,700, within the band: the panel average is 4.0, well above 3.5, and the start is in 4 weeks, before the project.",
      "The project is urgent and we can't wait, so I approve. Candidate A had the best score and is worth 5,400, which is only 200 above the band anyway. Let the candidate sign this week before someone else makes an offer. To avoid discussions I would keep it confidential, nobody needs to know the amount.",
    ],
    ar: [
      "لا أستطيع الموافقة على 5,400. عقد المرشح أ يشترط إشعارًا مدته 3 أشهر، أي أنه سيصل بعد بداية المشروع بنحو 7 أسابيع، فيسقط مبرر الاستثناء. كما أن المبلغ أعلى بمقدار 1,000 من راتب الموظف 4 صاحب الخبرة نفسها، وإذا طالب الأربعة الأقدم بالمثل فالكلفة 3,000 شهريًا أي 36,000 في السنة. أوصي بالمرشح ب براتب بين 4,600 و4,700 ضمن النطاق: متوسطه 4.0 وهو فوق الحد المطلوب، ويباشر قبل المشروع.",
      "المشروع لا ينتظر، لذلك أوافق على العرض. المرشح أ حصل على أعلى درجة وهو يستحق 5,400، والفرق 200 فقط فوق الحد. لنوقّع هذا الأسبوع قبل أن يخطفه غيرنا، ولا داعي لأن يعرف الفريق بالمبلغ حتى لا تبدأ المقارنات.",
    ],
  },
  "tech-cs-01-the-loudest-account": {
    en: [
      "I'd start with the school network, not with the nine complaints. Notice has to come 60 days before renewal, so they have 12 days left to leave, their use is down to 61 and nobody has spoken to the decision-maker for 4 months. No complaints from them worries me more than nine from a customer who uses us more every month. I'll call them first thing and try to meet the same day. The restaurant chain looks worse, but its notice date has passed, so it renews; I'll plan it for next week. Our client gets two hours in the afternoon and a written plan by Thursday.",
      "The most important thing is the angry customer, so I will spend the whole day on the nine complaints. They wrote to senior management and we can't lose them. I will apologise, listen to them and offer a discount to keep them happy. After that the restaurant chain has the nearest renewal so I will write to them when there is time. The schools are fine since they have no complaints.",
    ],
    ar: [
      "سأبدأ بشبكة المدارس لا بالشكاوى التسع. الإشعار يجب أن يصل قبل 60 يومًا من التجديد، أي أن أمامهم 12 يومًا ليقرروا المغادرة، واستخدامهم انخفض إلى 61، ولم يتحدث أحد مع صاحب القرار منذ 4 أشهر. هذا الصمت يقلقني أكثر من شكاوى عميل يزداد استخدامه كل شهر. سأتصل بهم صباحًا وأطلب لقاءً في اليوم نفسه. سلسلة المطاعم وضعها أصعب، لكن مهلة الإشعار انتهت لديها وسيتجدد عقدها، فأخطط لها الأسبوع القادم. وأخصص ساعتين بعد الظهر لخطة مكتوبة تصل قبل الخميس.",
      "الأهم هو العميل الغاضب، لذلك سأخصص اليوم كله للشكاوى التسع، فقد وصل الأمر إلى الإدارة العليا ولا يمكن أن نخسره. سأعتذر وأستمع إليه وأعرض خصمًا لإرضائه. بعد ذلك سلسلة المطاعم لأن تجديدها الأقرب. أما المدارس فوضعها جيد.",
    ],
  },
  "tech-cs-02-a-green-score": {
    en: [
      "Let's not make this review about the expansion. The score counts requests, and 540 of the 650 came from the operations coordinator, who has just moved to another department. Without that person we're at 110 requests, and at the three other sites only 3 of 34 trained people used the service. Before the review I'll ask who takes over and arrange a handover this week. The review itself is about use: 8 active people at each site within 60 days, starting with the south site. On the price we answer honestly, but each new site starts only once it has a named owner. Please take the expansion out of the forecast until then.",
      "The account is in great shape with 86 points and a satisfied customer, so this is the perfect time to expand. We should present the expansion in the review with a good price for both sites, and mention our new features. I would keep the review positive and thank them for the good year.",
    ],
    ar: [
      "لا أريد أن تدور المراجعة حول التوسع. المؤشر يعدّ الطلبات، و540 من أصل 650 أدخلها شخص واحد هو منسق العمليات، وقد انتقل هذا الأسبوع إلى إدارة أخرى. من دونه يبقى 110 طلبات، وفي المواقع الثلاثة الأخرى استخدم الخدمة 3 من أصل 34 متدربًا. قبل المراجعة أسأل من سيتولى المهمة وأرتب تسليم المهام. أما المراجعة فموضوعها الاستخدام: 8 نشطين في كل موقع خلال 60 يومًا. وعن السعر نجيب بصراحة، على أن يبدأ كل موقع جديد على مراحل بعد تسمية مسؤول فيه. ونرفع التوسع من التوقعات حتى ذلك الحين.",
      "الحساب ممتاز بمؤشر 86 وعميل راضٍ، وهذا هو الوقت المناسب للتوسع. نعرض التوسع في المراجعة مع سعر جيد للموقعين، ونتحدث عن المزايا الجديدة. ومن الأفضل أن نُبقي المراجعة إيجابية ونشكرهم على هذا العام.",
    ],
  },
  "tech-pj-01-the-red-task": {
    en: [
      "Please don't spend the 9,000. The furniture will be ready on day 35 and the inspection can't start before the equipment tests end on day 46, so it has days of float. The real delay is in a green line: the network crew starts on day 24, but the building work ends on day 20. That's 4 days late, and the move ends on day 59, which costs 20,000. I'd first ask whether the crew can start earlier. If not, 3 days of weekend shifts and 1 day with a second test team bring us back to day 55 for 5,600.",
      "Yes, please approve the 9,000 today. The furniture is the only red item and everything else is on track, so if we win the 5 days back we will be on time. I will monitor the situation closely and keep everyone informed. If needed we can also shorten the training a bit.",
    ],
    ar: [
      "لا أنصح بصرف 9,000. الأثاث يكتمل في اليوم 35، والفحص لا يبدأ قبل انتهاء اختبار الأجهزة في اليوم 46، فلديه هامش زمني كافٍ. التأخير الحقيقي في سطر أخضر: فريق الشبكة يبدأ في اليوم 24، بينما ينتهي البناء في اليوم 20. هذا تأخير 4 أيام، وينتهي الانتقال في اليوم 59 بتكلفة 20,000. أسأل أولًا هل يمكن البدء في موعد أبكر، وإلا فثلاثة أيام من عمل فريق الشبكة في العطلة ويوم واحد مع فريق ثانٍ للاختبار تعيدنا إلى اليوم 55 مقابل 5,600.",
      "نعم، أوافق على التوصيل السريع اليوم. الأثاث هو البند الأحمر الوحيد، وبقية المهام في موعدها، فإذا استعدنا الأيام الخمسة سنلتزم بالموعد. سنراقب الوضع ونبلغ الجميع، ويمكن أيضًا أن نختصر التدريب قليلًا إذا لزم الأمر.",
    ],
  },
  "tech-pj-02-one-more-change": {
    en: [
      "I recommend that we don't say yes yet. The note counts 8 days of float, but the two changes we approved already used 5 of them, so 3 days are left. The extra needs 8, which makes us 5 days late at 4,000 a day. That's 20,000 on top of 12,000 for the work: we would lose 12,000. I'd offer two ways: do it after the handover, since the site can open without it, or move the handover date in a signed change. Even then I'd keep some float, because any other problem would cost us from the first day.",
      "Good news from the client. The change needs 8 days and we have 8 days, so it fits exactly and we earn 8,000. I suggest we accept today to keep the relationship strong. If something slips, the team can do some overtime and catch up later.",
    ],
    ar: [
      "أوصي بألا نقبل الآن. المذكرة تحسب هامشًا من 8 أيام، لكن التغييرين المعتمدين استهلكا 5 منها، أي بقي 3 أيام فقط. والعمل المطلوب 8 أيام، فنتأخر 5 أيام بواقع 4,000 لليوم، أي 20,000 فوق 12,000 تكلفة العمل، والنتيجة خسارة 12,000. أقترح أحد طريقين: ننفّذ الربط بعد التسليم لأن الموقع يفتتح من دونه، أو نتفق على موعد تسليم جديد بملحق موقّع. وفي الحالتين نحتفظ بهامش، لأن أي طارئ سيكلّفنا من اليوم الأول.",
      "هذا خبر جيد. التغيير يحتاج إلى 8 أيام ولدينا 8 أيام، فالوقت يكفي ونربح 8,000. أقترح أن نقبل اليوم حفاظًا على العلاقة، وإذا حدث تأخير يعمل الفريق ساعات إضافية وسنعوّض ما فات.",
    ],
  },
  "tech-gm-01-close-east": {
    en: [
      "I don't recommend closing East. The 60 is a result of how we book costs. If East closes, the shared costs stay: only 30 of its 200 would go. And the night team, 90 a year, sits in East's costs but works for North, so we would pay for it anyway. East really contributes 230. Without it, the result goes from 390 to 190, not to 450. Instead I'd give East a target of 30% contribution in 12 months, and review the shared costs of 900, because that's where the larger amount is.",
      "I agree to close East. Two years of losses are enough, it saves us 60 a year and the result will rise to 450. North has the best margin, so we should put the people and the budget there. We should also cut costs across all regions and tell the staff early and with respect.",
    ],
    ar: [
      "لا أوصي بإغلاق الشرق، فالخسارة ناتجة عن طريقة تسجيل التكاليف. إذا أغلقناه تبقى التكاليف المشتركة كما هي تقريبًا، ولا نوفّر منها سوى 30. والفريق الليلي وتكلفته 90 مسجَّل على الشرق لكنه يعمل للشمال، وسندفع تكلفته في كل الأحوال. مساهمة الشرق الفعلية 230، ومن دونه تنخفض النتيجة من 390 إلى 190 لا أن ترتفع إلى 450. بدلًا من ذلك أضع هدفًا للشرق خلال 12 شهرًا، وأبدأ مراجعة التكاليف المشتركة لأنها 900.",
      "أوافق على إغلاق الشرق، فسنتان من الخسائر تكفيان، وسنوفّر 60 كل سنة وستصبح النتيجة أفضل، أي نصل إلى 450. الشمال هو الأعلى ربحًا فلنوجّه إليه الموظفين والميزانية. ويجب أيضًا أن نبلغ الموظفين مبكرًا وباحترام.",
    ],
  },
  "tech-gm-02-five-hundred-in-the-bank": {
    en: [
      "I recommend Project B now and Project A from Q4. Zero isn't our limit: if cash ends a quarter below 150, the bank can ask for the whole loan, 700. With A now we'd end Q3 with only 20, which is 130 short. With B now, the lowest point is 215 in Q3, and starting A in Q4 leaves 245 at the end of the year. Waiting costs almost nothing: after three years this plan brings 265, against 260 for A alone. The risk is the forecast, so I'd check cash every month and hold A if Q3 looks weaker than planned.",
      "I recommend project A because it earns twice as much, and growth needs courage. We have enough money in the bank and even at the lowest point we stay above zero. We should start project A right away before a competitor takes the location. If cash gets tight we can take another loan.",
    ],
    ar: [
      "أوصي بأن نبدأ بالمشروع ب الآن ثم المشروع أ من الربع الرابع. الصفر ليس حدّنا: إذا نزل الرصيد في نهاية أي ربع عن 150 فمن حق البنك أن يطلب سداد القرض كاملًا وهو 700. مع المشروع أ الآن ينتهي الربع الثالث برصيد 20 فقط. أما مع ب فأدنى رصيد 215 في الربع الثالث، ثم 245 في نهاية السنة بعد بدء أ. وتكلفة الانتظار تكاد لا تُذكر: بعد ثلاث سنوات تحقق هذه الخطة 265 مقابل 260. ولأن التوقعات قد تخطئ سأراجع النقد كل شهر.",
      "أوصي بالمشروع أ لأن عائده ضعف عائد الآخر، والنمو يحتاج إلى جرأة. لدينا ما يكفي في البنك، وحتى في أضعف ربع لا ينزل رصيدنا إلى ما دون الصفر. لنبدأ فورًا قبل أن يسبقنا منافس إلى الموقع، وإذا ضاق النقد نأخذ قرضًا جديدًا.",
    ],
  },
};

describe("the offline scorer on the added work samples", () => {
  for (const item of MORE)
    for (const lang of ["en", "ar"] as const)
      it(`tells a strong answer from a weak one: ${item.id} (${lang})`, () => {
        const [strong, weak] = ANSWERS[item.id]![lang].map((response) => offlineScore({ hidden: item.hidden.en, rubricKeys: item.targets, stage: "MAIN", response }));
        const first = item.targets[0]!;
        const level = (o: typeof strong) => o!.scores.find((s) => s.competencyKey === first)!.level;
        expect(level(strong) - level(weak), `${level(strong)} against ${level(weak)}`).toBeGreaterThanOrEqual(1);
        expect(level(strong)).toBeGreaterThanOrEqual(4);
        expect(level(weak)).toBeLessThanOrEqual(2);
        expect(strong!.embeddedDetailNoticed).toBe(true);
        expect(weak!.embeddedDetailNoticed).toBe(false);
        // Not only on the first skill: no skill rewards the weak answer over the strong one.
        strong!.scores.forEach((s, i) => expect(s.level, s.competencyKey).toBeGreaterThan(weak!.scores[i]!.level));
      });

  it("reads Arabic numerals as the same evidence, and quotes them as they were written", () => {
    const item = MORE.find((x) => x.id === "tech-gm-02-five-hundred-in-the-bank")!;
    const latin = ANSWERS[item.id]!.ar[0]!;
    const eastern = latin.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]!);
    const [a, b] = [latin, eastern].map((response) => offlineScore({ hidden: item.hidden.en, rubricKeys: item.targets, stage: "MAIN", response }));
    expect(b!.scores.map((x) => x.level)).toEqual(a!.scores.map((x) => x.level));
    b!.scores.forEach((x) => expect(eastern).toContain(x.evidenceQuote));
  });
});
