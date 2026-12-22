import { describe, expect, it } from "vitest";
import { ROLE_FAMILIES } from "@/lib/framework/role-families";
import { buildRoleProfile, createModel, recordBalance, recordItem, reviewHypotheses, selectNextTarget, shouldStop, updateModel } from "@/lib/engine";
import { BANK, WORLDS } from "@/lib/itembank";
import { bankContent, resolveBankItem, stageFor } from "@/lib/itembank/resolve";
import { HOME_WORLD, SETTINGS, fitsWorld, jobFit } from "@/lib/itembank/settings";
import { unquote } from "@/lib/text/quotes";

/** One whole assessment with curated cases: which cases it uses and how many skills it measures. */
function play(family: string, worldId: string | null, level: number) {
  const f = ROLE_FAMILIES.find((x) => x.key === family)!;
  const role = buildRoleProfile({ domainWeights: f.domainWeights, technicalSkills: f.technicalSkills.map((t) => t.key), importance: [], seniority: "mid" });
  let model = createModel(role);
  const used = new Set<string>();
  let elapsed = 0;
  while (!shouldStop(model, role, { totalMinutes: 50, elapsedMinutes: elapsed })) {
    const t = selectNextTarget(model, role, { totalMinutes: 50, elapsedMinutes: elapsed });
    const item = t && resolveBankItem(t, { usedIds: used, roleFamily: family, worldId });
    if (!t || !item) break;
    used.add(item.id);
    model = recordItem(model, { itemId: item.id, type: item.type, difficulty: item.difficulty, targets: item.targets, minutes: item.minutes, chapter: 1, purpose: t.purpose, timed: false, hypothesisId: t.hypothesisId });
    if (item.type === "FORCED_CHOICE_WORK_STYLE") model = recordBalance(model, item.hidden.en.howMuch!.map((h) => ({ id: h.id, pair: h.pair, right: h.right, chosen: h.right })));
    else {
      const scores = item.targets.map((competencyKey, i) => ({ competencyKey, level: Math.min(5, Math.max(1, level + ((used.size + i) % 3) - 1)), confidence: 0.75, evidenceQuote: "…" }));
      const ref = { itemId: item.id, type: item.type, difficulty: item.difficulty, timed: false };
      model = updateModel(model, { item: ref, stage: "MAIN", scores });
      // Every story case but a reflection ends with a change of plan, which shows adaptability.
      if (item.content.en.twist) model = updateModel(model, { item: ref, stage: "TWIST", scores: [{ competencyKey: "adaptability.handling-new-information", level, confidence: 0.7, evidenceQuote: "…" }] });
      model = reviewHypotheses(model, role);
    }
    elapsed += item.minutes;
  }
  const observed = Object.values(model.skills).filter((s) => s.observations.length);
  return { cases: [...used], skills: observed.length, domains: new Set(observed.map((s) => s.domain)).size };
}

describe("one company, one job (D-086)", () => {
  it("only names cases, companies and role families that exist", () => {
    const ids = new Set(BANK.map((b) => b.id));
    const worlds = new Set(WORLDS.map((w) => w.id));
    const families = new Set(ROLE_FAMILIES.map((f) => f.key));
    for (const [id, s] of Object.entries(SETTINGS)) {
      expect(ids.has(id), id).toBe(true);
      for (const w of s.worlds ?? []) expect(worlds.has(w), `${id}: ${w}`).toBe(true);
      for (const j of s.jobs ?? []) expect(families.has(j), `${id}: ${j}`).toBe(true);
    }
    for (const f of families) expect(worlds.has(HOME_WORLD[f]!), f).toBe(true);
  });

  it("keeps an assessment in one company, without measuring fewer skills", () => {
    let away = 0;
    let otherJob = 0;
    let all = 0;
    let before = 0;
    let after = 0;
    const areas: [string, number, number][] = [];
    for (const f of ROLE_FAMILIES)
      for (const level of [2, 3, 4]) {
        const world = HOME_WORLD[f.key]!;
        const r = play(f.key, world, level);
        all += r.cases.length;
        away += r.cases.filter((id) => !fitsWorld(id, world)).length;
        otherJob += r.cases.filter((id) => jobFit(id, f.key) < 0).length;
        after += r.skills;
        const plain = play(f.key, null, level);
        before += plain.skills;
        areas.push([`${f.key} at level ${level}`, r.domains, plain.domains]);
      }
    // No role loses a whole skill area to the story.
    expect(areas.filter(([, now, was]) => now < was)).toEqual([]);
    expect(away / all).toBeLessThanOrEqual(0.08);
    expect(otherJob / all).toBeLessThanOrEqual(0.12);
    expect(after).toBeGreaterThanOrEqual(before * 0.96);
  }, 30_000);

  it("gives a case that can't happen here its own company and people, in both languages", () => {
    for (const w of WORLDS)
      for (const locale of ["en", "ar"] as const)
        for (const item of BANK) {
          const { world, guest } = stageFor(item, w[locale], w.id, locale);
          if (fitsWorld(item.id, w.id)) expect(guest).toBeNull();
          else {
            expect(guest).toBe(world.companyName);
            expect(guest).not.toBe(w[locale].companyName);
            const text = JSON.stringify(bankContent(item, world, locale));
            expect(text, item.id).not.toContain(w[locale].companyName);
            for (const c of w[locale].cast) expect(text, `${item.id}: ${c.name}`).not.toContain(c.name);
          }
        }
  });

  it("drops a title's own quotation marks inside a sentence", () => {
    expect(unquote("“Six weeks”")).toBe("Six weeks");
    expect(unquote("«ستة أسابيع»")).toBe("ستة أسابيع");
    expect(unquote("Why “soon” fails")).toBe("Why “soon” fails");
    expect(unquote("“A” and “B”")).toBe("“A” and “B”");
  });
});
