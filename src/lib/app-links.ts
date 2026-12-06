/**
 * The two files that let an invitation link (https://<domain>/a/<token>) open
 * the Aalim phone app instead of the browser: Apple's
 * apple-app-site-association and Android's assetlinks.json. Both are served
 * from /.well-known only when the phone app is published for this domain
 * (APPLE_TEAM_ID / ANDROID_CERT_SHA256 set); otherwise the routes answer 404
 * and links open the website, which already works on phones.
 *
 * Only invitations (/a/…) and learning plans (/plan?s=…, D-076) are claimed:
 * everything else (sign-in, reports, Grow) stays on the web.
 */

/** The store identifier: the same value the app is built with (mobile/app.config.ts). */
export const DEFAULT_MOBILE_APP_ID = "com.aalim.app";

/** The path prefix invitation links use. */
export const INVITE_PATH = "/a/";
/** The path of a learning plan from someone's results. */
export const PLAN_PATH = "/plan";

type Env = Record<string, string | undefined>;

function appId(env: Env): string {
  const id = env.MOBILE_APP_ID?.trim();
  return id && /^[A-Za-z][\w-]*(\.[A-Za-z][\w-]*)+$/.test(id) ? id : DEFAULT_MOBILE_APP_ID;
}

/** An Apple Developer team ID: ten letters or digits. */
function teamId(env: Env): string | null {
  const t = env.APPLE_TEAM_ID?.trim().toUpperCase();
  return t && /^[A-Z0-9]{10}$/.test(t) ? t : null;
}

/**
 * The signing certificates' SHA-256 fingerprints, comma-separated, with or
 * without colons (Play App Signing's key, plus an upload or debug key if you
 * want those builds to open links too). Normalised to AA:BB:… as Android
 * expects; anything that isn't 32 bytes of hex is dropped.
 */
export function certFingerprints(env: Env): string[] {
  const out: string[] = [];
  for (const raw of (env.ANDROID_CERT_SHA256 ?? "").split(",")) {
    const hex = raw.replace(/[\s:]/g, "").toUpperCase();
    if (!/^[0-9A-F]{64}$/.test(hex)) continue;
    const pretty = hex.match(/../g)!.join(":");
    if (!out.includes(pretty)) out.push(pretty);
  }
  return out;
}

/** apple-app-site-association, or null when the iOS app isn't set up for this domain. */
export function appleAppSiteAssociation(env: Env = process.env) {
  const team = teamId(env);
  if (!team) return null;
  return {
    applinks: {
      details: [
        {
          appIDs: [`${team}.${appId(env)}`],
          components: [
            { "/": `${INVITE_PATH}*`, comment: "Assessment invitations" },
            { "/": PLAN_PATH, comment: "Learning plans" },
          ],
        },
      ],
    },
  };
}

/** assetlinks.json, or null when the Android app isn't set up for this domain. */
export function assetLinks(env: Env = process.env) {
  const prints = certFingerprints(env);
  if (!prints.length) return null;
  return [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: { namespace: "android_app", package_name: appId(env), sha256_cert_fingerprints: prints },
    },
  ];
}

/** The response both routes send: JSON with no redirect, cached for an hour, or a plain 404. */
export function wellKnownResponse(body: unknown): Response {
  if (body === null) return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  return Response.json(body, { headers: { "Cache-Control": "public, max-age=3600" } });
}
