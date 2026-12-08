#!/usr/bin/env node
/**
 * Database set-up for the container's start (see docker-entrypoint.sh), for hosts
 * such as Render that give you one database user.
 *
 *   node scripts/db-bootstrap.mjs app-url     Make sure the runtime role (aalim_app) exists with
 *                                             DATABASE_APP_PASSWORD, then print its connection URL.
 *                                             Prints nothing if the database user may not create
 *                                             roles; the app then connects as the owner.
 *   node scripts/db-bootstrap.mjs grants      Re-apply the runtime role's grants (after migrations).
 *   node scripts/db-bootstrap.mjs needs-seed  Exit 0 when the built-in framework is missing, 1 when
 *                                             it is there.
 *
 * Messages go to stderr, so stdout carries only the URL.
 */
import pg from "pg";

const ROLE = "aalim_app";
const log = (message) => process.stderr.write(`[aalim] ${message}\n`);

const ownerUrl = process.env.DATABASE_URL;
if (!ownerUrl) {
  log("DATABASE_URL is not set");
  process.exit(2);
}

async function withOwner(fn) {
  const client = new pg.Client({ connectionString: ownerUrl });
  await client.connect();
  try {
    return await fn(client);
  } finally {
    await client.end();
  }
}

const roleExists = async (client) => (await client.query("SELECT 1 FROM pg_roles WHERE rolname = $1", [ROLE])).rowCount > 0;

async function appUrl() {
  const password = process.env.DATABASE_APP_PASSWORD;
  if (!password) return;
  try {
    await withOwner(async (client) => {
      const verb = (await roleExists(client)) ? "ALTER" : "CREATE";
      const { rows } = await client.query(`SELECT format('${verb} ROLE %I LOGIN PASSWORD %L', $1::text, $2::text) AS sql`, [ROLE, password]);
      await client.query(rows[0].sql);
      log(`${verb === "CREATE" ? "created" : "checked"} the runtime role ${ROLE}`);
    });
  } catch (error) {
    // 42501: this database user may not create or change roles. Anything else (the database is
    // unreachable, for example) is a real failure: stop rather than quietly run without the role.
    if (error?.code !== "42501") throw error;
    log(
      `this database user may not create the runtime role ${ROLE}, so the app will connect as the owner. ` +
        "Everything works, but row-level security is not enforced as a second line of defence. " +
        "To turn it on, create the role yourself and set DATABASE_APP_URL (docs/deploy.md).",
    );
    return;
  }
  const url = new URL(ownerUrl);
  url.username = ROLE;
  url.password = password;
  process.stdout.write(url.toString());
}

/** The same grants as the row-level-security migration, safe to repeat. */
async function grants() {
  await withOwner(async (client) => {
    if (!(await roleExists(client))) return;
    await client.query(`GRANT USAGE ON SCHEMA public TO ${ROLE}`);
    await client.query(`GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO ${ROLE}`);
    const { rows } = await client.query(
      "SELECT to_regclass('public._prisma_migrations') IS NOT NULL AS migrations, to_regprocedure('app_org()') IS NOT NULL AS fns",
    );
    if (rows[0].migrations) await client.query(`REVOKE ALL ON "_prisma_migrations" FROM ${ROLE}`);
    if (rows[0].fns) await client.query(`GRANT EXECUTE ON FUNCTION app_org(), app_user() TO ${ROLE}`);
    await client.query(`ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO ${ROLE}`);
    log(`granted the runtime role ${ROLE} access to the app's tables`);
  });
}

async function needsSeed() {
  const count = await withOwner(async (client) => {
    const { rows } = await client.query("SELECT to_regclass('public.competency') IS NOT NULL AS ready");
    if (!rows[0].ready) return 0;
    const result = await client.query('SELECT count(*)::int AS n FROM competency WHERE "organizationId" IS NULL');
    return result.rows[0].n;
  });
  process.exitCode = count > 0 ? 1 : 0;
}

const commands = { "app-url": appUrl, grants, "needs-seed": needsSeed };
const command = commands[process.argv[2]];
if (!command) {
  log(`usage: node scripts/db-bootstrap.mjs ${Object.keys(commands).join(" | ")}`);
  process.exit(2);
}
command().catch((error) => {
  log(`${process.argv[2]} failed: ${error.message}`);
  process.exit(2);
});
