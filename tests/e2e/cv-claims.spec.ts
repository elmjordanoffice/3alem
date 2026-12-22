import { expect, test } from "@playwright/test";
import { freshInvitation, withDb } from "./db";
import { setPrefs, signIn, trackErrors } from "./helpers";
import { runSession } from "./answer";

test.describe.configure({ timeout: 300_000 });

const CV = `Layla Haddad
layla.haddad@example.com | +962 79 555 1234 | Amman
Date of birth: 12/03/1990

Experience
Operations Supervisor, Amman Logistics Co. | 2019 - 2024
- Led a team of 12 warehouse staff across two shifts.
- Reduced order fulfilment time by 30% in 2022 by redesigning the picking route.
- Managed a JOD 400,000 annual operations budget.
- Handled customer escalations and negotiated with suppliers.

Education
BSc Industrial Engineering, University of Jordan, 2018

Skills: planning and prioritisation, stakeholder management, Excel`;

const ACCOUNT =
  "When I started in 2021 an order took about 5 days from picking to dispatch. I mapped the picking route myself over two weeks with the shift leads, moved the fast-moving items near the dock, and trained both shifts. By the end of 2022 it took about 3.5 days. My manager approved the layout change; the shift leads ran the training sessions.";

test("a candidate who adds a CV is first asked about their own work, and the report compares the CV", async ({ page, context, baseURL }) => {
  await setPrefs(context, baseURL!, { locale: "en" });
  const errors = trackErrors(page);
  const email = `cand-cv-${Date.now()}@test.aalim`;
  const token = await freshInvitation(email, "Layla Haddad");
  await page.goto(`/a/${token}`);

  // The CV is optional, and says plainly what happens to it.
  const cv = page.getByRole("region", { name: "Your CV (optional)" });
  await expect(cv).toContainText(/removed before anything reads it/);
  await cv.getByRole("button", { name: "Paste the text" }).click();
  await cv.getByRole("textbox").fill(CV);
  await cv.getByRole("button", { name: "Done" }).click();
  await expect(cv.getByRole("status")).toContainText(/CV added · \d+ words/);

  await page.getByLabel(/I have read how my data is used/).click();
  await page.getByRole("button", { name: "Continue" }).click();

  // The briefing says the first questions are about their own work.
  await expect(page.getByText(/^First, (one question|\d questions) about your own work$/)).toBeVisible();
  await page.getByRole("button", { name: "I'm ready" }).click();
  await page.getByRole("button", { name: "Start chapter 1" }).click();

  // The first question is about their own work, names the topic, and does not give away the figure.
  await expect(page.getByText("About your own work", { exact: true })).toBeVisible();
  await expect(page.locator("h1").first()).toHaveText("Your work in your words");
  const scenario = page.locator("main .reading").first();
  await expect(scenario).not.toContainText("30%");
  await expect(scenario).not.toContainText("400,000");

  // Answer the account questions in detail, then the rest of the session generically.
  for (let i = 0; i < 6; i++) {
    if (!(await page.getByText("About your own work", { exact: true }).isVisible())) break;
    const areas = page.locator("main textarea");
    for (let a = 0; a < (await areas.count()); a++) if (await areas.nth(a).isVisible()) await areas.nth(a).fill(ACCOUNT);
    const submit = page.getByRole("button", { name: /^(Continue|Submit answer)$/ }).last();
    await expect(submit).toBeEnabled();
    const before = await page.locator("main").innerText();
    await submit.click();
    await expect.poll(async () => page.locator("main").innerText().catch(() => before), { timeout: 20_000 }).not.toBe(before);
  }
  await runSession(page, /you're done/);

  // Stored: the redacted CV only, and claims with statuses.
  const session = await withDb(async (c) =>
    (await c.query(`SELECT s.id, s."cvText" FROM assessment_session s JOIN invitation i ON i.id = s."invitationId" WHERE i.email = $1`, [email])).rows[0],
  );
  expect(session.cvText).toContain("Reduced order fulfilment time by 30%");
  expect(session.cvText).not.toContain("layla.haddad@example.com");
  expect(session.cvText).not.toContain("555 1234");
  expect(session.cvText).not.toContain("12/03/1990");
  expect(session.cvText).not.toMatch(/^Layla Haddad/);

  await expect
    .poll(async () => withDb(async (c) => (await c.query(`SELECT status FROM report WHERE "sessionId" = $1`, [session.id])).rows[0]?.status ?? null), { timeout: 30_000 })
    .toBe("READY");
  const claims = await withDb(async (c) => (await c.query(`SELECT band, status, selected, "probeItemId" FROM cv_claim WHERE "sessionId" = $1 ORDER BY position`, [session.id])).rows);
  expect(claims.some((c) => c.band === "FACT" && c.status === "NEEDS_DOCUMENT")).toBe(true);
  const asked = claims.filter((c) => c.probeItemId);
  expect(asked.length).toBeGreaterThanOrEqual(1);
  expect(asked.every((c) => !["PENDING", "NOT_COVERED"].includes(c.status))).toBe(true);
  expect(claims.some((c) => c.status === "PENDING")).toBe(false);
  // Claim answers earn no skill points.
  const claimScores = await withDb(async (c) =>
    (await c.query(`SELECT count(*)::int AS n FROM item_score sc JOIN cv_claim cl ON cl."probeItemId" = sc."itemId" WHERE cl."sessionId" = $1`, [session.id])).rows[0].n,
  );
  expect(claimScores).toBe(0);
  expect(errors).toEqual([]);

  // The hiring team sees what the CV says next to what the assessment saw, in the fixed wording.
  await context.clearCookies();
  await signIn(page, "orgadmin@aalim.dev");
  await page.goto(`/app/reports/${session.id}`);
  const section = page.getByRole("region", { name: "Does the CV hold up?" });
  await expect(section).toBeVisible();
  await section.getByRole("button", { name: /^(Show|See) / }).click();
  await expect(section).toContainText(/They never judge honesty/);
  // Whose CV it was (D-093).
  await expect(section).toContainText("Compared with the CV the candidate added.");
  await expect(section).toContainText("Reduced order fulfilment time by 30%");
  // The same answer went to every question, so it backs the 30% line and says nothing about the team or the budget.
  await expect(section.getByRole("listitem").filter({ hasText: "Reduced order fulfilment time by 30%" }).first()).toContainText("consistent with the CV");
  await expect(section.getByRole("listitem").filter({ hasText: "Led a team of 12" }).first()).toContainText(/The answer didn't mention “12/);
  await expect(section.getByRole("listitem").filter({ hasText: "annual operations budget" }).first()).toContainText(/The answer didn't mention “.*400,000.*”, so nothing supports this line yet/);
  await expect(section).toContainText(/Can be confirmed with a document/);
  await expect(section).not.toContainText(/\b(lied|false|dishonest|fabricat)/i);

  // The last part of the session, the ladder, answers how far they can be pushed. Never as a limit or a promise.
  const ladder = page.getByRole("region", { name: "How far can you push them?" });
  await expect(ladder).toContainText("Step 4");
  await expect(ladder).toContainText(/Not a limit, and not a forecast/);
  await expect(ladder).not.toContainText(/\b(ceiling|high potential|low potential|aptitude|fast learner|slow learner)\b/i);

  // The other ways a CV can get here, or not, on the same report.
  const show = async (cv: { source: string | null; offered: boolean }, claims = true) => {
    await withDb((c) => c.query(`UPDATE report SET content = jsonb_set(content::jsonb, '{cv}', $2::jsonb) ${claims ? "" : "- 'claims'"} WHERE "sessionId" = $1`, [session.id, JSON.stringify(cv)]));
    await page.reload();
    if (claims) await section.getByRole("button", { name: /^(Show|See) / }).click();
  };
  await show({ source: "employer", offered: true });
  await expect(section).toContainText("Compared with the CV your team added. The candidate saw it before starting.");
  if (process.env.CV_SHOT) await section.screenshot({ path: process.env.CV_SHOT });
  await show({ source: "candidate", offered: true });
  await expect(section).toContainText("Compared with a CV the candidate added in place of the one your team had.");
  await show({ source: null, offered: true }, false);
  await expect(section).toContainText(/chose to start without the CV you added.*doesn't count against them/);
});
