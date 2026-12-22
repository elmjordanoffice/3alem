import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { freshInvitation, withDb } from "./db";
import { setPrefs, signIn, trackErrors } from "./helpers";

test.describe.configure({ timeout: 120_000 });

const cvs = (...names: string[]) => names.map((n) => path.join(__dirname, "../fixtures/cvs", n));
const invitation = (email: string) => withDb(async (c) => (await c.query(`SELECT id, name, "cvText", "cvAddedAt" FROM invitation WHERE email = $1 ORDER BY "createdAt" DESC LIMIT 1`, [email])).rows[0]);
const sessionFor = (email: string) => withDb(async (c) => (await c.query(`SELECT s.id, s."cvText", s."cvSource" FROM assessment_session s JOIN invitation i ON i.id = s."invitationId" WHERE i.email = $1`, [email])).rows[0]);

async function openRole(page: Page) {
  const id = await withDb(async (c) => (await c.query(`SELECT id FROM assessment_template WHERE title = 'Operations Team Lead' LIMIT 1`)).rows[0].id);
  await page.goto(`/app/assessments/${id}`);
}

test("a recruiter invites from CV files; the candidate sees the CV and keeps it", async ({ page, browser, context, baseURL }) => {
  await setPrefs(context, baseURL!, { locale: "en" });
  const errors = trackErrors(page);
  const stamp = Date.now();
  const omar = `cv-omar-${stamp}@test.aalim`;
  const layla = `cv-layla-${stamp}@test.aalim`;
  await signIn(page, "orgadmin@aalim.dev");
  await openRole(page);
  await page.getByRole("button", { name: "Invite candidates" }).first().click();
  const dialog = page.getByRole("dialog");
  await dialog.locator('input[type="file"]').setInputFiles(cvs("omar-two-column.pdf", "layla-ar.pdf"));

  // The name and address come from the files, in English and Arabic, and can be changed.
  await expect(dialog.getByLabel("Name for omar-two-column.pdf")).toHaveValue("Omar Nasser");
  await expect(dialog.getByLabel("Name for layla-ar.pdf")).toHaveValue("ليلى حداد");
  await expect(dialog.getByLabel("Email address for omar-two-column.pdf")).toHaveValue("omar.nasser@example.com");
  await dialog.getByLabel("Email address for omar-two-column.pdf").fill(omar);

  // The same address twice can't be sent.
  await dialog.getByLabel("Email address for layla-ar.pdf").fill(omar);
  await dialog.getByRole("button", { name: "Create links" }).click();
  await expect(dialog.getByText("This email address is already in the list.")).toBeVisible();
  await dialog.getByLabel("Email address for layla-ar.pdf").fill(layla);
  await dialog.getByRole("button", { name: "Create links" }).click();
  await expect(dialog.getByText(/Links created/)).toBeVisible();
  const link = await dialog.locator("li, div").filter({ hasText: omar }).locator("code, .font-mono").filter({ hasText: "/a/" }).first().textContent();

  // Only the cleaned text is kept.
  const stored = await invitation(omar);
  expect(stored.cvText).toContain("Reduced order fulfilment time by 30%");
  expect(stored.cvText).not.toMatch(/Omar|Nasser|example\.com/);
  expect((await invitation(layla)).cvText).toContain("بنسبة 30%");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("row").filter({ hasText: "Omar Nasser" }).first()).toContainText("CV added");

  const cand = await browser.newContext();
  await setPrefs(cand, baseURL!, { locale: "en" });
  const cp = await cand.newPage();
  const candErrors = trackErrors(cp);
  await cp.goto(link!.replace(/^https?:\/\/[^/]+/, baseURL!), { waitUntil: "networkidle" });
  const cv = cp.getByRole("region", { name: "Your CV" });
  await expect(cv).toContainText(/added your CV to this invitation/);
  await cv.getByRole("button", { name: "See what will be read" }).click();
  await expect(cv.getByRole("region", { name: "The CV text that will be read" })).toContainText("Reduced order fulfilment time by 30%");
  await cp.getByLabel(/I have read how my data is used/).click();
  await cp.getByRole("button", { name: "Continue" }).click();
  await expect(cp.getByText(/^First, (one question|\d questions) about your own work$/)).toBeVisible();

  const s = await sessionFor(omar);
  expect(s.cvSource).toBe("employer");
  expect(s.cvText).toContain("Reduced order fulfilment time by 30%");
  // It moved to the session, so the invitation no longer holds it.
  const after = await invitation(omar);
  expect(after.cvText).toBeNull();
  expect(after.cvAddedAt).not.toBeNull();
  await cand.close();
  expect([...errors, ...candErrors]).toEqual([]);
});

test("a CV can be added to an earlier invitation, and the candidate can start without it or use their own", async ({ page, browser, context, baseURL }) => {
  await setPrefs(context, baseURL!, { locale: "en" });
  const stamp = Date.now();
  const people = [
    { email: `cv-without-${stamp}@test.aalim`, name: `Sami Test${stamp % 1000}` },
    { email: `cv-own-${stamp}@test.aalim`, name: `Dana Test${stamp % 1000}` },
  ];
  const tokens = [await freshInvitation(people[0]!.email, people[0]!.name), await freshInvitation(people[1]!.email, people[1]!.name)];
  await signIn(page, "orgadmin@aalim.dev");
  await openRole(page);

  const attach = async ({ name, email }: { name: string; email: string }, item: string) => {
    await page.getByRole("button", { name: `Actions for ${name}` }).click();
    const chooser = page.waitForEvent("filechooser");
    await page.getByRole("menuitem", { name: item }).click();
    await (await chooser).setFiles(cvs("rana.pdf"));
    await expect(page.getByText(`CV added for ${name}.`, { exact: false }).first()).toBeVisible();
    // An earlier message can still be on screen: wait for this one to be stored.
    await expect.poll(async () => (await invitation(email)).cvText ?? "").toContain("month-end close");
  };
  for (const p of people) {
    await attach(p, "Add a CV");
    await expect(page.getByRole("row").filter({ hasText: p.name })).toContainText("CV added");
  }
  // Taken back, then added again.
  await page.getByRole("button", { name: `Actions for ${people[0]!.name}` }).click();
  await page.getByRole("menuitem", { name: "Remove the CV" }).click();
  await expect(page.getByText("CV removed.")).toBeVisible();
  expect(await invitation(people[0]!.email)).toMatchObject({ cvText: null, cvAddedAt: null });
  await attach(people[0]!, "Add a CV");

  const start = async (token: string, choose: (p: Page) => Promise<void>) => {
    const ctx = await browser.newContext();
    await setPrefs(ctx, baseURL!, { locale: "en" });
    const p = await ctx.newPage();
    await p.goto(`/a/${token}`, { waitUntil: "networkidle" });
    await choose(p);
    await p.getByLabel(/I have read how my data is used/).click();
    await p.getByRole("button", { name: "Continue" }).click();
    await expect(p.getByRole("button", { name: "I'm ready" })).toBeVisible({ timeout: 30_000 });
    await ctx.close();
  };
  await start(tokens[0]!, async (p) => {
    await p.getByRole("button", { name: "Start without it" }).click();
    await expect(p.getByText("You'll start without a CV.")).toBeVisible();
  });
  await start(tokens[1]!, async (p) => {
    await p.getByLabel("Use a newer version").setInputFiles(cvs("omar-two-column.pdf"));
    await expect(p.getByText(/omar-two-column\.pdf · \d+ words/)).toBeVisible();
  });
  expect(await sessionFor(people[0]!.email)).toMatchObject({ cvText: null, cvSource: null });
  const own = await sessionFor(people[1]!.email);
  expect(own.cvSource).toBe("candidate");
  expect(own.cvText).toContain("Reduced order fulfilment time by 30%");
  expect(own.cvText).not.toContain("month-end close");
});

test("only people who may invite can read CV files, and the phone app can send one", async ({ request, baseURL }) => {
  const file = { name: "cv.txt", mimeType: "text/plain", buffer: Buffer.from("Layla Haddad\nOperations Supervisor, Amman Logistics Co. | 2019 - 2024\nLed a team of 12 warehouse staff.") };
  expect((await request.post("/api/hire/cv", { multipart: { file } })).status()).toBe(401);
  await request.post("/api/auth/sign-in/email", { data: { email: "candidate@aalim.dev", password: "aalim-demo-2026" }, headers: { origin: baseURL! } });
  expect((await request.post("/api/hire/cv", { multipart: { file } })).status()).toBe(403);

  const email = `cv-phone-${Date.now()}@test.aalim`;
  const token = await freshInvitation(email, "Layla Haddad");
  const pre = await request.fetch(`/api/a/${token}/cv`, { method: "OPTIONS" });
  expect(pre.headers()["access-control-allow-origin"]).toBe("*");
  const read = await request.post(`/api/a/${token}/cv`, { multipart: { file } });
  expect(await read.json()).toMatchObject({ ok: true });
  // The phone's landing view carries the company's CV, and only the choice to keep it uses it.
  await withDb((c) => c.query(`UPDATE invitation SET "cvText" = 'Led a team of 12 warehouse staff across two shifts.', "cvAddedAt" = now() WHERE email = $1`, [email]));
  expect((await (await request.get(`/api/m/${token}`)).json()).invitedCv.text).toContain("team of 12");
  const started = await request.post(`/api/m/${token}`, { data: { action: "start", locale: "en", extraTime: 1, untimed: false, largerText: false, consent: true, humanReview: false } });
  expect(started.status()).toBe(200);
  expect(await sessionFor(email)).toMatchObject({ cvText: null, cvSource: null });
});
