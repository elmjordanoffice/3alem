import { expect, type Page } from "@playwright/test";

export const ANSWER =
  "First I would check the numbers in the materials and confirm the risk with the people involved. I would tell my manager today, explain the trade-off clearly, and agree on who does what by Friday.";

/** Answer whatever task is on screen, in a generic but complete way. */
export async function answerCurrent(page: Page) {
  const main = page.locator("main");
  // Follow-ups and reasons: any empty textarea.
  // Choice / chain / forced choice: pick the first option in every radio group.
  const groups = main.locator('[role="radiogroup"]');
  for (let i = 0; i < (await groups.count()); i++) {
    const g = groups.nth(i);
    if (!(await g.isVisible())) continue;
    const first = g.locator("label").first();
    if (await first.count()) await first.click();
  }
  // Chain: walk through rounds.
  for (let r = 0; r < 6; r++) {
    const next = main.getByRole("button", { name: /Next round/ });
    if (!(await next.count()) || !(await next.isVisible())) break;
    await main.locator('[role="radiogroup"] label').first().click();
    await next.click();
  }
  if (await main.getByRole("button", { name: /Next round|Previous round/ }).count()) {
    await main.locator('[role="radiogroup"] label').first().click();
  }
  // Allocation: put everything on the first row.
  const numbers = main.locator('input[type="number"]');
  if (await numbers.count()) {
    const total = await page.getByText(/^Split \d+ points$/).first().textContent();
    const n = Number(total?.match(/\d+/)?.[0] ?? 100);
    await numbers.first().fill(String(n));
  }
  // Inbox: triage every message, reply to the first two.
  const inboxList = main.getByRole("list", { name: /Inbox/ });
  if (await inboxList.count()) {
    const items = inboxList.locator("li");
    const count = await items.count();
    for (let i = 0; i < count; i++) {
      await items.nth(i).locator("button").first().click();
      const action = i < 2 ? "Reply now" : "Later";
      await main.getByRole("button", { name: action, exact: true }).click();
      if (i < 2) await main.locator('textarea[id^="reply-"]').fill(ANSWER);
    }
  }
  // Role-play: three turns, then end.
  const chatInput = main.locator("#roleplay-input");
  if (await chatInput.count()) {
    for (const line of ["I understand, and I'm sorry this has hit your team. Can you tell me which invoices are affected?", "I will check them today and send you a corrected summary by 4pm, with what we are changing.", "Would a short call tomorrow at 10 help to confirm everything is fixed?"]) {
      if (!(await chatInput.isEnabled())) break;
      await chatInput.fill(line);
      await main.getByRole("button", { name: "Send" }).click();
      await expect(main.locator('[role="log"]')).toContainText(line.slice(0, 20));
      await page.waitForTimeout(200);
    }
    const end = main.getByRole("button", { name: "End conversation" });
    if (await end.isEnabled()) await end.click();
  }
  // Rich-text editor.
  const editor = main.locator(".ProseMirror");
  if (await editor.count()) {
    await editor.first().click();
    await page.keyboard.type(ANSWER, { delay: 0 });
  }
  const areas = main.locator("textarea:not(#roleplay-input):not([id^=reply-])");
  for (let i = 0; i < (await areas.count()); i++) {
    const a = areas.nth(i);
    if ((await a.isVisible()) && (await a.isEnabled()) && !(await a.inputValue())) await a.fill(ANSWER);
  }
}

/**
 * The last part, where the scenes get harder: ask, decide, plan, and read hints
 * when it breaks. Always takes the first options, so it breaks sooner or later.
 */
export async function climbLadder(page: Page) {
  const main = page.locator("main");
  const press = (name: string | RegExp) => main.getByRole("button", { name });
  for (let step = 0; step < 80; step++) {
    // One move at a time: wait for the last one to land.
    await expect(main.locator('[aria-busy="true"]')).toHaveCount(0, { timeout: 20_000 });
    await page.waitForLoadState("networkidle");
    if (await press("Start").isVisible()) await press("Start").click();
    else if (await press(/^(Show me the first hint|Show hint \d|Show a strong answer|Go to the fresh scene)$/).isVisible()) await press(/^(Show me the first hint|Show hint \d|Show a strong answer|Go to the fresh scene)$/).click();
    else if (await main.locator('input[name^="steps-"]').count()) {
      const boxes = main.locator('label:has(input[name^="steps-"])');
      for (let i = 0; i < 7 && (await main.locator('input[name^="steps-"]:checked').count()) < 3; i++) if (!(await boxes.nth(i).locator("input").isChecked())) await boxes.nth(i).click();
      await main.locator("textarea").fill(ANSWER);
      await press(/^(Send answer|Try again)$/).click();
    } else if (await main.locator('input[name^="course-"]').count()) {
      const ask = main.locator('section[aria-labelledby="asks-h"] li button:enabled').first();
      if (await ask.count()) {
        await ask.click();
        await page.waitForTimeout(150);
        continue;
      }
      await main.locator('label:has(input[name^="course-"])').first().click();
      await press(/^(This is my decision|Continue)$/).click();
    } else return;
    await page.waitForTimeout(250);
  }
}

/** Answer every scene until the completion heading appears. */
/** Runs a session to the end; returns how long each answer took to move to the next screen (ms). */
export async function runSession(page: Page, doneHeading: RegExp): Promise<number[]> {
  const seenTypes = new Set<string>();
  const transitions: number[] = [];
  for (let step = 0; step < 140; step++) {
    await page.waitForLoadState("networkidle");
    if (await page.getByRole("heading", { name: doneHeading }).isVisible()) break;
    const startChapter = page.getByRole("button", { name: /^Start chapter \d/ });
    if ((await startChapter.isVisible()) && (await startChapter.isEnabled())) {
      await startChapter.click();
      await expect(startChapter).toBeHidden({ timeout: 20_000 });
      continue;
    }
    if (await page.locator("#stretch-title").or(page.getByRole("heading", { name: "Now it gets harder, on purpose" })).first().isVisible()) {
      await climbLadder(page);
      continue;
    }
    const label = await page.locator("#task-label").textContent({ timeout: 15_000 });
    const signature = `${await page.locator("h1").first().textContent()}|${label}`;
    seenTypes.add(label ?? "");
    await answerCurrent(page);
    const submit = page.getByRole("button", { name: /^(Continue|Submit answer)$/ }).last();
    await expect(submit).toBeEnabled({ timeout: 10_000 });
    const clicked = Date.now();
    await submit.click();
    // Wait until the screen moves on: a new stage, a new scene, a transition or the end.
    await expect
      .poll(
        async () => {
          if (await page.getByRole("heading", { name: doneHeading }).isVisible()) return "done";
          if (await page.getByRole("button", { name: /^Start chapter \d/ }).isVisible()) return "transition";
          if (await page.getByRole("heading", { name: "Now it gets harder, on purpose" }).isVisible()) return "ladder";
          const h = await page.locator("h1").first().textContent().catch(() => "");
          const l = await page.locator("#task-label").textContent({ timeout: 500 }).catch(() => "");
          return `${h}|${l}`;
        },
        { timeout: 20_000, intervals: [50] },
      )
      .not.toBe(signature);
    transitions.push(Date.now() - clicked);
  }
  return transitions;
}
