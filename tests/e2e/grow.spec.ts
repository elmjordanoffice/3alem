import { expect, test, type Page } from "@playwright/test";
import { withDb } from "./db";
import { ANSWER, climbLadder, runSession } from "./answer";
import { setPrefs, trackErrors } from "./helpers";

test.describe.configure({ timeout: 300_000 });

/** Rate every response of the case on screen, cycling through the given ratings, and compare. */
async function rateCase(page: Page, ratings: string[]) {
  const responses = page.locator("article fieldset");
  await expect(responses).toHaveCount(5);
  const compare = page.getByRole("button", { name: "Compare with ours" });
  await expect(compare).toBeDisabled();
  for (let i = 0; i < 5; i++) await responses.nth(i).getByText(ratings[i % ratings.length]!, { exact: true }).click();
  await compare.click();
}

test("a newcomer is up and running in a few minutes: quick start, starting check, today's case", async ({ page, context, baseURL }) => {
  await setPrefs(context, baseURL!, { locale: "en" });
  const errors = trackErrors(page);
  const email = `quick-${Date.now()}@test.aalim`;
  await page.goto("/sign-up");
  await page.getByLabel("Full name").fill("Omar Saleh");
  await page.getByLabel("Work email").fill(email);
  await page.getByLabel("Password").fill("quick-password-123");
  await page.getByRole("button", { name: "Create account" }).click();
  await page.getByRole("radio", { name: /For myself/ }).click();
  await page.getByRole("link", { name: "Go to my space" }).click();
  await expect(page).toHaveURL(/\/app\/grow\/start/);

  // Four short questions, mostly one tap each.
  await expect(page.getByRole("heading", { name: "What kind of work do you do?" })).toBeVisible();
  await page.getByRole("radio", { name: "People manager" }).click();
  await page.getByRole("radio", { name: "5–10 years" }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("radio", { name: "Get promoted" }).click();
  await page.getByRole("button", { name: "Next" }).click();
  // A CV is optional; it only suggests strengths.
  await page.getByRole("button", { name: /Have a CV/ }).click();
  await page.getByRole("textbox", { name: /Have a CV/ }).fill(
    "Omar Saleh\nOperations Manager, Northwind | 2019 - present\n- Led a team of 12 and ran weekly planning and prioritisation.\n- Analysed delivery data to find the root cause of late shipments.",
  );
  await page.getByRole("textbox", { name: /Have a CV/ }).blur();
  await expect(page.getByText(/Your CV points to/)).toBeVisible();
  await expect(page.getByText("From your CV").first()).toBeVisible();
  await page.getByRole("button", { name: "Next" }).click();
  // What to work on: two suggestions are preselected (not the strengths the CV showed); add a third.
  await expect(page.getByRole("heading", { name: "What do you want to work on?" })).toBeVisible();
  await expect(page.getByRole("checkbox", { checked: true })).toHaveCount(2);
  await page.getByRole("checkbox", { name: /Adaptability/ }).click();
  await page.getByRole("button", { name: "Find my starting point" }).click();

  // The starting check: one case per area, every response rated, a reason for each.
  await expect(page).toHaveURL(/\/app\/grow\/check/);
  await page.getByRole("button", { name: "Start", exact: true }).click();
  for (let i = 0; i < 3; i++) {
    await expect(page.getByText(`${i + 1} of 3`, { exact: true })).toBeVisible();
    await rateCase(page, i % 2 ? ["Weak", "Strong"] : ["Strong", "Makes it worse", "Helps"]);
    await expect(page.getByRole("heading", { name: "The idea behind it" })).toBeVisible();
    await expect(page.getByText(/From research|From practice/)).toBeVisible();
    await page.getByRole("button", { name: i === 2 ? "See my levels" : "Next case", exact: true }).click();
  }
  await expect(page.getByRole("heading", { name: "A first look at where you stand" })).toBeVisible({ timeout: 15_000 });
  await expect(page.locator("main li").filter({ hasText: /Emerging|Developing|Proficient|Advanced/ })).toHaveCount(3);

  // Home: today's case by name, and levels marked as early.
  await page.getByRole("link", { name: "Go to My growth" }).click();
  await expect(page.getByText("Early estimate")).toHaveCount(3);
  await page.getByRole("link", { name: "Open the case" }).click();
  await expect(page).toHaveURL(/\/app\/grow\/today/);
  // Some titles are a quote themselves; shown inside a sentence they keep one pair of marks.
  const title = (await page.locator("h1").textContent())!.replace(/^“|”$/g, "");
  await rateCase(page, ["Helps"]);
  // The case stays put after rating, so the reasons can be read. Then one thing to try.
  await expect(page.getByRole("heading", { name: "How to do it" })).toBeVisible();
  await page.getByRole("button", { name: "I'll try this" }).click();
  await expect(page.getByText(/It's on your My growth page/)).toBeVisible();
  await page.getByRole("link", { name: "Back to My growth" }).click();
  await expect(page.getByRole("heading", { name: "Done for today" })).toBeVisible();
  await expect(page.getByText("You practised today")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Where you stand" })).toBeVisible();

  // Back from work: say what happened, and it's kept with the idea.
  await expect(page.getByText(`From “${title}”`)).toBeVisible();
  await page.getByRole("button", { name: "I tried it" }).click();
  await page.getByLabel("What happened?").fill("I stayed quiet and they had the answer already.");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByRole("heading", { name: "You're trying this at work" })).toHaveCount(0);
  await page.getByRole("link", { name: /Your ideas/ }).click();
  await expect(page.locator("main details")).toHaveCount(4);
  await page.locator("summary").filter({ hasText: title }).click();
  await expect(page.getByText("I stayed quiet and they had the answer already.")).toBeVisible();

  // Answers are scored on the server, and stay private.
  const rows = await withDb(async (c) => (await c.query(`SELECT a.source, count(*)::int AS n FROM grow_answer a JOIN "user" u ON u.id = a."userId" WHERE u.email = $1 GROUP BY a.source ORDER BY a.source`, [email])).rows);
  expect(rows).toEqual([{ source: "check", n: 3 }, { source: "daily", n: 1 }]);
  const leaked = await withDb(async (c) => (await c.query(`SELECT count(*)::int AS n FROM assessment_session s JOIN "user" u ON u.id = s."subjectUserId" WHERE u.email = $1 AND s."organizationId" IS NOT NULL`, [email])).rows[0].n);
  expect(leaked).toBe(0);
  expect(errors).toEqual([]);
});

test("going deeper: a full assessment, a longer case with feedback, and the coach", async ({ page, context, baseURL }) => {
  await setPrefs(context, baseURL!, { locale: "en" });
  const errors = trackErrors(page);
  const email = `grow-${Date.now()}@test.aalim`;
  await page.goto("/sign-up");
  await page.getByLabel("Full name").fill("Layla Nasser");
  await page.getByLabel("Work email").fill(email);
  await page.getByLabel("Password").fill("grow-password-123");
  await page.getByRole("button", { name: "Create account" }).click();
  await page.getByRole("radio", { name: /For myself/ }).click();
  await page.getByRole("link", { name: "Go to my space" }).click();
  await expect(page).toHaveURL(/\/app\/grow\/start/);
  await page.getByRole("radio", { name: "Engineering or tech" }).click();
  await page.getByRole("radio", { name: "2–5 years" }).click();
  await page.getByLabel(/Your job title/).fill("Software engineer");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("radio", { name: "Become a team lead" }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: "Skip" }).click();
  await page.getByRole("button", { name: "Find my starting point" }).click();
  // Skipping the check is fine: today's case is ready either way.
  await page.getByRole("link", { name: "Skip to today's case" }).click();
  await page.goto("/app/grow");
  await expect(page.getByRole("heading", { name: /Hi, Layla/ })).toBeVisible();
  await expect(page.getByText("Private to you")).toBeVisible();

  // Find where it gets hard: the ladder on its own, private, with one thing to try at the end.
  await page.getByRole("link", { name: /Find where it gets hard/ }).click();
  await page.getByRole("link", { name: /Hard decisions/ }).click();
  await expect(page.getByRole("heading", { name: "This gets harder, on purpose" })).toBeVisible();
  await climbLadder(page);
  await expect(page.getByRole("heading", { name: "One thing to try this week" })).toBeVisible({ timeout: 20_000 });
  await expect(page.getByText(/You can take this one again from/)).toBeVisible();
  await page.goto("/app/grow");

  await page.getByRole("button", { name: /Full skills assessment/ }).click();
  await expect(page).toHaveURL(/\/grow\/session\//);
  await page.getByRole("button", { name: "I'm ready" }).click();
  await page.getByRole("button", { name: "Start chapter 1" }).click();
  await expect(page.locator("#task-label")).toBeVisible({ timeout: 20_000 });
  await runSession(page, /Your profile is on its way/);
  await page.getByRole("link", { name: "See my profile" }).click();
  await expect(page.getByRole("heading", { name: "Your development plan" })).toBeVisible({ timeout: 30_000 });
  // The candidate view hides hiring-only sections.
  await expect(page.getByRole("heading", { name: "Interview questions" })).toHaveCount(0);

  // Practice with feedback, then a twist round.
  await page.getByRole("button", { name: "Practise this" }).first().click();
  await expect(page).toHaveURL(/\/app\/grow\/practice\//);
  // Personal: tied to the roadmap, the role they're aiming for and their industry.
  const why = page.getByRole("region", { name: "Why this one" });
  await expect(why).toContainText(/roadmap to “Become a team lead”|which your goal needs/);
  await expect(why).toContainText("Team lead");
  const editor = page.locator(".ProseMirror");
  if (await editor.count()) {
    await editor.click();
    await page.keyboard.type(ANSWER);
  }
  for (const g of await page.locator('main [role="radiogroup"]').all()) await g.locator("label").first().click();
  const numbers = page.locator('main input[type="number"]');
  if (await numbers.count()) await numbers.first().fill(String(Number((await page.getByText(/^Split \d+ points$/).first().textContent())?.match(/\d+/)?.[0] ?? 100)));
  for (const a of await page.locator("main textarea:not(#reflection)").all()) if ((await a.isVisible()) && !(await a.inputValue())) await a.fill(ANSWER);
  await page.getByRole("button", { name: "Get feedback" }).click();
  await expect(page.getByRole("heading", { name: "Feedback" })).toBeVisible({ timeout: 20_000 });
  await expect(page.getByText("One strong approach", { exact: true })).toBeVisible();
  // A first practice is a milestone, and the week's ring moves.
  const moment = page.getByRole("region", { name: /Milestone unlocked|Up a level|Week goal met/ });
  await expect(moment).toContainText("First rep");
  // Every new scenario is a card for the collection.
  await expect(moment).toContainText("1 card collected");
  await page.getByLabel("Reflection note").fill("Next time I will quantify the risk before deciding.");
  await page.getByRole("button", { name: "Save note" }).click();
  await expect(page.getByRole("button", { name: "Saved" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Where you are, and the next level" })).toBeVisible();

  // Deliberate practice: the same scenario again, with the first attempt's advice in view.
  const firstUrl = page.url();
  await page.getByRole("button", { name: "Try this one again" }).click();
  await expect(page).not.toHaveURL(firstUrl);
  await expect(page.getByText(/Second attempt: same scenario/)).toBeVisible();

  // A longer case counts towards the day too, and the scenarios practised are on the shelf.
  await page.goto("/app/grow");
  await expect(page.getByText("You practised today")).toBeVisible();
  await page.goto("/app/grow/progress");
  await expect(page.getByRole("region", { name: "Your collection" })).toContainText(/\d+ of \d+ scenes/);

  // Coach.
  await page.goto("/app/grow/coach");
  await page.getByRole("button", { name: "Plan my practice for this week" }).click();
  await expect(page.locator('[role="log"]')).toContainText(/hours|sessions/, { timeout: 20_000 });

  // Grow data is private: no organisation can read it.
  const leaked = await withDb(async (c) => (await c.query(`SELECT count(*)::int AS n FROM assessment_session s JOIN "user" u ON u.id = s."subjectUserId" WHERE u.email = $1 AND s."organizationId" IS NOT NULL`, [email])).rows[0].n);
  expect(leaked).toBe(0);
  expect(errors).toEqual([]);
});
