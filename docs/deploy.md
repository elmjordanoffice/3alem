# Going live

A step-by-step launch for Aalim, assuming no prior setup. Allow about half a day for the website. Payments, the legal review and the phone app are separate tracks you can run in parallel.

There are two ways to host it, both using the same container image (`Dockerfile`):

- **Option A, a platform** (Railway, Render, Fly.io, DigitalOcean App Platform): they run the container, the database and HTTPS for you. Easiest to operate.
- **Option B, your own server** with Docker Compose (`deploy/`): one Linux server runs everything, including HTTPS and nightly backups. Cheapest, and you control where the data lives.

## What you need

| Thing | Why | Example |
|---|---|---|
| A host for a long-running container | Background work (scoring, reports) runs inside the server unless you add Redis | Railway, Render, Fly.io, or a Linux server with Docker |
| PostgreSQL 16 | All data; you'll create two roles | The platform's Postgres, Neon, Supabase (Option B includes it) |
| An email provider with SMTP | Invitations, password resets, reports, reminders | Resend, Postmark, Amazon SES |
| A domain | Candidates and users open links on it | `aalim.yourcompany.com` |
| An Anthropic API key (recommended) | Real AI scoring, reports, scenarios and coaching; without it Aalim runs on its offline engine, which is coarser | console.anthropic.com |
| A Stripe account (to charge) | Subscriptions, invoices and tax | stripe.com |
| Error tracking (recommended) | Hear about failures before customers do | Sentry, or a Slack webhook |
| A lawyer's review | The privacy policy, terms and DPA are templates | |

Don't use a serverless-only host (for example Vercel on its own) unless you also run Redis and the worker elsewhere: in-process background jobs stop when a serverless request ends.

## Option A: a platform

### Quickest: Render with the Blueprint

The repository includes `render.yaml`, a Render Blueprint: one web service built from the `Dockerfile` and one Postgres database, both in Frankfurt. It works on Render's free plans, which have no pre-deploy step or shell, so the container does the set-up itself each time it starts (`docker-entrypoint.sh`):

- creates the runtime role `aalim_app` with a generated password and connects the app as it, so row-level security applies;
- applies pending migrations (`MIGRATE_ON_START=1`);
- loads the competency framework if it isn't there yet (`SEED_ON_START=1`);
- uses the service's `onrender.com` address for sign-in and links until you set `BETTER_AUTH_URL`.

Steps:

1. Sign in at [dashboard.render.com](https://dashboard.render.com) with GitHub, and allow Render to see this repository.
2. Choose **New > Blueprint**, pick the repository and the branch to deploy.
3. Render lists what it will create (`aalim` and `aalim-db`) and asks for four values. All can stay empty to start:
   - `ANTHROPIC_API_KEY`: empty runs the offline engine.
   - `SMTP_URL` and `MAIL_FROM`: empty means no emails go out; invite candidates with **Links only**.
   - Render accepts these values only now; later, change them on the service's **Environment** page.
4. Choose **Deploy Blueprint**. The first build takes about 10 to 15 minutes (it installs a browser for PDF export).
5. Open the service's `onrender.com` address. `/api/health` should say `"status":"ok"`. Sign up, choose **For my organisation**, and you're its admin.

Good to know:

- **Free plans.** The web service sleeps after 15 minutes without visits, and the next visit takes about a minute. Reading a scanned CV can take about a minute a page, against a few seconds on a full processor. The free database is deleted 30 days after it's created, has 1 GB and no backups, and you can have only one. For real use, change `plan:` in `render.yaml` to `0.5c-512mb` (web, $7 a month) and `0.1c-256mb` (database, $6 a month), or upgrade each one on its page in Render.
- **The runtime role.** If the start-up log says the database user may not create roles, the app connects as the owner: everything works, but row-level security isn't the second line of defence. Create `aalim_app` yourself (step A2) and set `DATABASE_APP_URL` to turn it on.
- **Your own domain.** Add it under the service's **Settings > Custom Domains**, then set `BETTER_AUTH_URL` and `APP_URL` to `https://` plus the domain.
- **The two scheduled jobs** (step A8) aren't in the Blueprint: Render's cron jobs cost at least $1 a month each. A free scheduler such as cron-job.org can call them with the service's `CRON_SECRET` (on its **Environment** page).

The steps below are for any platform, or for setting Render up by hand.

### A1. Put the code on the main branch

Merge the development branch into `main` (via a pull request), then connect the platform to the repository so it deploys `main`. Choose **Dockerfile** as the build method if asked.

### A2. Create the database and its two roles

Aalim connects with two roles:
- **Owner** (`DATABASE_URL`): runs migrations and trusted system tasks.
- **Runtime** (`DATABASE_APP_URL`): a non-owner role, so row-level security keeps organisations apart.

On the new database, run this as an admin, with long random passwords (`openssl rand -hex 24`):

```sql
CREATE ROLE aalim LOGIN PASSWORD 'owner-password';
CREATE ROLE aalim_app LOGIN PASSWORD 'app-password';
CREATE DATABASE aalim OWNER aalim;
```

If your provider created the database and owner for you, create only `aalim_app`. The migrations grant it access.

### A3. Set the environment variables

Required:

| Variable | Value |
|---|---|
| `DATABASE_URL` | `postgresql://aalim:owner-password@HOST:5432/aalim?sslmode=require` |
| `DATABASE_APP_URL` | `postgresql://aalim_app:app-password@HOST:5432/aalim?sslmode=require` |
| `BETTER_AUTH_SECRET` | 32+ random characters: `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | `https://aalim.yourcompany.com` |
| `APP_URL` | the same URL (links in emails, PDFs and exports) |
| `SMTP_URL` | your provider's SMTP URL, e.g. `smtps://resend:API_KEY@smtp.resend.com:465` |
| `MAIL_FROM` | `Aalim <hello@yourcompany.com>` (a sender your provider has verified) |
| `CRON_SECRET` | another random string: `openssl rand -hex 24` |

Recommended: `ANTHROPIC_API_KEY`, `SENTRY_DSN` (or `ERROR_WEBHOOK_URL`), and your company details for the legal pages (`LEGAL_ENTITY_NAME` and friends). Payments need the `STRIPE_*` variables. Every optional setting is listed, with its default, in `.env.example` and in [Settings reference](#settings-reference) below.

### A4. Service settings

| Setting | Value |
|---|---|
| Build | the repository's `Dockerfile` |
| Release / pre-deploy command | `npx prisma migrate deploy` |
| Port | `3000` |
| Health check path | `/api/health` |

The image includes headless Chromium, so **Export PDF** works. If you build without the Dockerfile (Nixpacks, Heroku-style buildpacks), use build `npm ci && npm run db:generate && npm run build && npx playwright-core install --with-deps --only-shell chromium` and start `npm run start -- -p $PORT`; without Chromium, Export PDF falls back to the browser's own print-to-PDF. The image also includes Tesseract and Poppler, which read scanned CVs; without the Dockerfile, install the system packages `tesseract-ocr` and `poppler-utils`, or scanned CVs are turned away while every other file still works.

### A5. Seed the framework, once

From the platform's shell or a one-off job:

```bash
npm run db:seed
```

In production this loads only the competency framework, role families and tracks. Never run `npm run db:seed:demo` in production: it creates demo accounts with a published password.

### A6. Point the domain

- Add the domain in the platform's settings and create the DNS record it gives you; HTTPS is issued automatically.
- Make sure `BETTER_AUTH_URL` and `APP_URL` match it exactly.
- Open `https://aalim.yourcompany.com/api/health`: you should see `"status":"ok"`.

### A7. Set up email

- In your email provider, verify the sending domain by adding its SPF and DKIM DNS records, and ideally DMARC.
- Test with a password reset to your own address.

### A8. Schedule the two jobs

Either use the platform's cron feature (or cron-job.org, GitHub Actions):

```bash
# nightly: retention sweep (deletes data past each organisation's retention period)
curl -X POST -H "Authorization: Bearer $CRON_SECRET" https://aalim.yourcompany.com/api/cron/retention
# hourly, at minute 0: opt-in Grow reminders
curl -X POST -H "Authorization: Bearer $CRON_SECRET" https://aalim.yourcompany.com/api/cron/reminders
```

or add a second, small service from the same image with the command `node scripts/scheduler.mjs` and `SCHEDULER_TARGET=https://aalim.yourcompany.com` (plus `CRON_SECRET`). It calls both on schedule.

### A9. (When you grow) add Redis and a worker

Set `REDIS_URL` and add another service from the same image with the command `npm run worker`. Jobs then become durable and retried, and the web server stays light.

## Option B: your own server with Docker Compose

You need a Linux server (2 vCPU and 4 GB of memory is plenty to start) with Docker installed, ports 80 and 443 open, and a DNS `A` record for your domain pointing at it. Choose the server's region with your customers' data-location expectations in mind.

1. Copy the repository to the server (`git clone`, then check out `main`).
2. Fill in the settings:
   ```bash
   cd deploy
   cp env.example .env
   ```
   Set `DOMAIN`, the two database passwords, `BETTER_AUTH_SECRET`, `CRON_SECRET`, email and (optionally) `ANTHROPIC_API_KEY`. Use `openssl rand -hex 32` for secrets. Add any optional setting from `.env.example` to the same file.
3. Start everything:
   ```bash
   docker compose up -d --build
   ```
   This starts Postgres (with both roles), the app (it applies migrations on start), the scheduler for the two jobs, nightly backups into `deploy/backups/`, and Caddy, which gets the HTTPS certificate.
4. Seed the framework, once:
   ```bash
   docker compose exec app npm run db:seed
   ```
5. Open `https://your-domain/api/health`.

To update later: `git pull && docker compose up -d --build`. To add Redis and the worker: put `REDIS_URL=redis://redis:6379` in `deploy/.env` and run `docker compose --profile scale up -d`.

## Payments (Stripe)

Billing stays off, and everything is unlimited, until `STRIPE_SECRET_KEY` is set. Do this first in Stripe's **test mode**, then repeat with live keys.

1. **Products and prices.** In Stripe, create two products: *Starter* (USD 149 a month, and optionally 1,490 a year) and *Growth* (USD 399 a month, optionally 3,990 a year). The prices, allowances and AI budgets shown in the app come from `src/lib/billing/plans.ts`; keep them in step with Stripe.
2. **Keys and price IDs.** Set `STRIPE_SECRET_KEY`, `STRIPE_PRICE_STARTER_MONTHLY` and `STRIPE_PRICE_GROWTH_MONTHLY`. The monthly/yearly switch appears only when both `STRIPE_PRICE_STARTER_YEARLY` and `STRIPE_PRICE_GROWTH_YEARLY` are set.
3. **Webhook.** Add an endpoint at `https://your-domain/api/billing/webhook` with the events `checkout.session.completed`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.paid` and `invoice.payment_failed`, on API version `2026-11-18.endive` (the version the Stripe library in the app uses). Put its signing secret in `STRIPE_WEBHOOK_SECRET`.
4. **Customer portal.** In Stripe's billing portal settings, allow updating payment methods, viewing invoices, switching between the four prices, and cancelling at the end of the billing period. Plan changes for existing subscribers happen there.
5. **Tax.** If you charge tax (VAT and similar), turn on Stripe Tax for your registrations and set `STRIPE_AUTOMATIC_TAX=on`. Checkout then requires a billing address and collects tax IDs.
6. **Enterprise.** Set `SALES_EMAIL` to show a "Talk to us" button. For an Enterprise customer, a platform admin opens **Platform admin → Billing** on the organisation and sets its invitation allowance and AI budget (or extends a trial). If you bill them through Stripe with a custom price, add `plan=enterprise` to that price's metadata.
7. **Test** with card `4242 4242 4242 4242`: subscribe from **Organisation → Billing**, check the plan shows as active, open "Manage billing and invoices", and cancel. Stripe's own pages don't offer Arabic, so they follow the browser's language.

How limits work:
- New organisations start a 14-day trial with 5 candidate invitations, whichever ends first. Organisations that existed before billing was turned on get the same trial from that moment.
- Paid plans count candidate invitations per month of the billing period (yearly plans too). A Hire invitation counts once per person per assessment, however often the link is re-sent; a Team member counts once per team. Personal Grow use is never counted.
- When a plan runs out, or a payment has failed for more than 7 days, only *new* invitations stop. Anyone already invited can always finish, and reports, decisions, exports and data rights stay available. Admins see a banner on Home and get an email when a payment fails.
- Deleting an organisation cancels its subscription in Stripe first.
- For trying the limits locally without Stripe, `BILLING_FORCE=all` (or a list of organisation ids) turns billing on outside production; it is ignored in production.

## AI

1. Set `ANTHROPIC_API_KEY`. `AALIM_MODEL` overrides the default model.
2. Run the smoke test once. It makes a handful of real calls, checks the results and prints the cost per call and an estimate per assessment:
   ```bash
   npm run ai:smoke                       # Option A: from the platform's shell
   docker compose exec app npm run ai:smoke   # Option B
   ```
3. Set monthly spending caps (USD): `AI_BUDGET_ORG_MONTHLY_USD` (each organisation, default 100; a paid plan sets its own), `AI_BUDGET_PERSONAL_MONTHLY_USD` (all personal Grow use together, default 200) and optionally `AI_BUDGET_TOTAL_MONTHLY_USD` (everything). Organisation admins get an email at 80% and 100%. Past the cap, new work runs on the offline engine; an assessment already scored by the model finishes on it.
4. Set a matching monthly limit in the Anthropic console as a final backstop.

## Legal and trust

The site has a privacy policy (`/privacy`), terms (`/terms`), "How Aalim uses AI" (`/ai`) and a security page (`/security`), in English and Arabic. Until `LEGAL_ENTITY_NAME` is set they show a "draft" notice, so placeholders can't go live unnoticed, and search engines are asked not to index the site (a staging copy is never indexed either). Once it is set, the public pages (home, sign-in, sign-up, brand and the legal pages) become indexable, with a sitemap at `/sitemap.xml`.

1. Set your company details: `LEGAL_ENTITY_NAME`, `LEGAL_ADDRESS`, `CONTACT_EMAIL`, `PRIVACY_EMAIL`, `SECURITY_EMAIL`, `GOVERNING_LAW`, and your providers: `HOSTING_PROVIDER`, `HOSTING_REGION`, `DATABASE_PROVIDER`, `EMAIL_PROVIDER`. Optionally add Arabic versions of the name, address, governing law and region with an `_AR` suffix (for example `LEGAL_ENTITY_NAME_AR`). When the texts change, update `LEGAL_LAST_UPDATED` in `src/lib/legal.ts`.
2. Have a lawyer review the pages and the data processing agreement template. `docs/legal/README.md` lists what to check and the regimes that may apply (for example GDPR and the EU AI Act, UK GDPR, New York City's rules on automated employment decision tools, and Saudi, UAE and Jordanian data protection laws).
3. In each organisation's settings, set the retention period (default 12 months).

## Monitoring

- **Uptime:** point a monitor (Better Stack, UptimeRobot, the platform's own) at `/api/health`. It returns 503 if the database is unreachable, and reports which AI, email and billing modes are on (never secrets).
- **Errors:** set `SENTRY_DSN` to send server errors to Sentry, and/or `ERROR_WEBHOOK_URL` to post a one-line summary to Slack or Teams (an incoming-webhook URL). Private links are masked in reports; request headers and cookies are never sent.
- **Logs:** errors are also written as one JSON line each to the server log.
- **Versions:** set `APP_VERSION` (for example the git commit) to see which build is running in `/api/health`; Railway and Render are detected automatically.

## Backups

- **Managed Postgres (Option A):** turn on daily backups and point-in-time recovery in the provider's settings.
- **Option B:** a compressed dump is written to `deploy/backups/` every night and kept for 14 days (`BACKUP_KEEP_DAYS`). Copy that folder off the server (object storage, or your provider's volume snapshots).
- **Test a restore** before launch, into a scratch database:
  ```bash
  gunzip -c aalim-2026-12-01.sql.gz | psql "postgresql://aalim:PASSWORD@HOST:5432/aalim_restore_test"
  ```

## Create your organisation and the first admin

1. Open the site, sign up, choose **For my organisation**, and name it. You become its admin.
2. To unlock platform tools (item review, admin), make yourself a platform admin once:
   ```sql
   UPDATE "user" SET "isPlatformAdmin" = true WHERE email = 'you@yourcompany.com';
   ```
3. Try it end to end before inviting anyone real:
   - create a role from a job description;
   - invite yourself;
   - take the assessment on a phone;
   - read the report, export the PDF and record a decision;
   - try Grow from a second account;
   - if billing is on, subscribe with a test card.

## (Optional) Publish the phone app

The phone app is in `mobile/` (Expo). It is for learning: Learn teaches Aalim's 42 skills in short lessons with practice, and the Library holds book lessons; both work offline and send nothing anywhere. It also opens assessment invitations, so candidates can take an assessment in the app instead of the browser. You need an Expo account, an Apple Developer account (yearly fee) and a Google Play developer account (one-off fee). [The store listing](app-store.md) has the listing text in both languages, the privacy answers and the screenshot list.

1. **Choose the app's identifier**, for example `com.yourcompany.aalim`. It is the bundle identifier on iOS and the package name on Android (default `com.aalim.app`). It can be changed until the first store release, and never after. Set it as `APP_ID` when you build, and as `MOBILE_APP_ID` on the web app.
2. **Point the app at your server.** Set `EXPO_PUBLIC_API_URL=https://aalim.yourcompany.com` and `APP_LINK_HOST=aalim.yourcompany.com` for the build: as EAS environment variables, or in the `env` of each profile in `mobile/eas.json`. Without `APP_LINK_HOST`, invitation and plan links open the website; `aalim://` links always open the app.
3. **Build and submit** with Expo's EAS, from `mobile/`. This uploads the code to Expo's build service.
   - `npx eas build --profile preview --platform all` makes installable test builds for your own phones (an APK on Android, an ad hoc build on iOS);
   - `npx eas build --profile production --platform all` makes the store builds (build numbers go up by themselves);
   - `npx eas submit --profile production --platform all` sends them to App Store Connect and Google Play.
4. **Let invitation links open the app.** On the web app, set:
   - `APPLE_TEAM_ID` (on your Apple Developer membership page) so `/.well-known/apple-app-site-association` is served;
   - `ANDROID_CERT_SHA256`, the SHA-256 fingerprint of the app signing key (on the Play Console's App integrity page), so `/.well-known/assetlinks.json` is served. Add your upload key's fingerprint too, comma-separated, if test builds should open links.

   Both routes answer 404 until they're set. Only invitation links (`/a/`) and learning plans (`/plan`, from "Keep going on your phone" under Grow and Team results) are claimed; everything else stays on the web.
5. **Fill in the store forms** from [the store listing](app-store.md): the privacy policy URL (`https://aalim.yourcompany.com/privacy`, which has a section on the phone app), App Privacy on iOS and Data safety on Google Play, the age rating, and the screenshots. The iOS build declares the same data in its privacy manifest.
6. **Test on real phones before you submit**: an iPhone on iOS 26 (Liquid Glass), an older iPhone, an Android phone, each in English and Arabic, light and dark; open an invitation link from an email; finish an assessment with the connection off part of the way.

Until then, candidates use the website on their phones, which already uses the swipe deck.

## Launch checklist

- [ ] `/api/health` is `ok` on the real domain, over HTTPS
- [ ] A password reset email arrives, and isn't in spam (SPF, DKIM, DMARC)
- [ ] `npm run ai:smoke` passes; budgets and the Anthropic console limit are set
- [ ] Stripe: test subscription, portal and cancellation work; webhook shows deliveries succeeding; live keys, live price IDs and the live webhook secret swapped in
- [ ] Company details set; lawyer has reviewed privacy, terms and the DPA
- [ ] Uptime monitor and error reporting are on, and a test error reached you
- [ ] Backups are on, and one restore has been tried
- [ ] The scheduled jobs ran (check the scheduler's or cron's log)
- [ ] A pilot with a few internal volunteers, reports read together with a hiring manager
- [ ] For the first week, watch logs, email delivery, AI spend and Stripe

## Settings reference

Everything optional, with its default. Required settings are in step A3.

| Variable | Default | What it does |
|---|---|---|
| `ANTHROPIC_API_KEY` | none (offline engine) | Turns on the AI |
| `AI_PROVIDER` | `auto` | `anthropic`, `offline` or `auto` (uses the key if set) |
| `AALIM_MODEL` | built-in default | Model for every AI call |
| `AI_BUDGET_ORG_MONTHLY_USD` | `100` | Each organisation's monthly AI cap (a paid plan sets its own) |
| `AI_BUDGET_PERSONAL_MONTHLY_USD` | `200` | All personal Grow use together |
| `AI_BUDGET_TOTAL_MONTHLY_USD` | none | Ceiling for everything |
| `STRIPE_SECRET_KEY` | none (billing off) | Turns on billing |
| `STRIPE_WEBHOOK_SECRET` | none | Verifies Stripe's webhook calls |
| `STRIPE_PRICE_STARTER_MONTHLY`, `STRIPE_PRICE_STARTER_YEARLY`, `STRIPE_PRICE_GROWTH_MONTHLY`, `STRIPE_PRICE_GROWTH_YEARLY` | none | Stripe price IDs; yearly ones are optional |
| `STRIPE_AUTOMATIC_TAX` | off | `on` to calculate tax and collect tax IDs at checkout |
| `SALES_EMAIL` | none (button hidden) | Enterprise "Talk to us" address |
| `BILLING_FORCE` | none | Development and tests only: turn billing on without Stripe (`all` or organisation ids); ignored in production |
| `LEGAL_ENTITY_NAME`, `LEGAL_ADDRESS`, `GOVERNING_LAW` | draft placeholders | Company details on the legal pages |
| `CONTACT_EMAIL`, `PRIVACY_EMAIL`, `SECURITY_EMAIL` | placeholders | Contact addresses on the legal and trust pages |
| `HOSTING_PROVIDER`, `HOSTING_REGION`, `DATABASE_PROVIDER`, `EMAIL_PROVIDER` | placeholders | Subprocessors listed in the privacy policy |
| `LEGAL_ENTITY_NAME_AR`, `LEGAL_ADDRESS_AR`, `GOVERNING_LAW_AR`, `HOSTING_REGION_AR` | the English value | Arabic versions for the Arabic legal pages |
| `AI_LOG_RETENTION_DAYS` | `30` | Days the text of AI requests is kept before it's cleared (rows go after 13 months) |
| `SENTRY_DSN` | none | Sends server errors to Sentry |
| `ERROR_WEBHOOK_URL` | none | Posts error summaries to Slack or Teams |
| `APP_VERSION` | detected or `dev` | Shown in `/api/health` |
| `REDIS_URL` | none (in-process jobs) | Durable background jobs; run `npm run worker` |
| `WORKER_CONCURRENCY` | `4` | Jobs the worker runs at once |
| `BETTER_AUTH_TRUSTED_ORIGINS` | none | Extra allowed origins, comma-separated |
| `CHROMIUM_PATH` | Playwright's Chromium | Browser used for PDF export, if not the bundled one |
| `MIGRATE_ON_START` | off | `1` to apply migrations when the container starts |
| `SEED_ON_START` | off | `1` to load the competency framework when the container starts, if it isn't there yet |
| `DATABASE_APP_PASSWORD` | none | For hosts with one database user: the container creates the runtime role `aalim_app` with this password and sets `DATABASE_APP_URL` (ignored when `DATABASE_APP_URL` is set) |
| `DESIGN_GALLERY` | off | `on` to show the internal component gallery at `/design` in production |
| `AALIM_WEBHOOK_SECRET` | none | Signs outgoing webhooks to your own systems |
| `MOBILE_APP_ID` | `com.aalim.app` | The phone app's identifier, for the two link files below |
| `APPLE_TEAM_ID` | none (file not served) | Serves `/.well-known/apple-app-site-association`, so invitation links open the iOS app |
| `ANDROID_CERT_SHA256` | none (file not served) | Signing key fingerprints, comma-separated; serves `/.well-known/assetlinks.json` for the Android app |
| `APP_STORE_URL`, `PLAY_STORE_URL` | none (links hidden) | The phone app's store pages, linked from the learning plan page (`/plan`) |
