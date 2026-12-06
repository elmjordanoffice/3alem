import { describe, expect, it } from "vitest";
import { appleAppSiteAssociation, assetLinks, certFingerprints, wellKnownResponse } from "@/lib/app-links";

const PRINT = "14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64:16:A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5";

describe("app links (.well-known)", () => {
  it("serves nothing until the phone app is set up for the domain", () => {
    expect(appleAppSiteAssociation({})).toBeNull();
    expect(assetLinks({})).toBeNull();
    expect(appleAppSiteAssociation({ APPLE_TEAM_ID: "not-a-team" })).toBeNull();
    expect(assetLinks({ ANDROID_CERT_SHA256: "abc" })).toBeNull();
  });

  it("claims only invitation and learning-plan links for the iOS app", () => {
    const aasa = appleAppSiteAssociation({ APPLE_TEAM_ID: "abcde12345" })!;
    expect(aasa.applinks.details).toEqual([
      {
        appIDs: ["ABCDE12345.com.aalim.app"],
        components: [
          { "/": "/a/*", comment: "Assessment invitations" },
          { "/": "/plan", comment: "Learning plans" },
        ],
      },
    ]);
    const custom = appleAppSiteAssociation({ APPLE_TEAM_ID: "ABCDE12345", MOBILE_APP_ID: "com.example.talent" })!;
    expect(custom.applinks.details[0]?.appIDs).toEqual(["ABCDE12345.com.example.talent"]);
    // A malformed app ID falls back to the default rather than publishing garbage.
    expect(appleAppSiteAssociation({ APPLE_TEAM_ID: "ABCDE12345", MOBILE_APP_ID: "not an id" })!.applinks.details[0]?.appIDs).toEqual(["ABCDE12345.com.aalim.app"]);
  });

  it("normalises Android fingerprints and drops bad ones", () => {
    const bare = PRINT.replace(/:/g, "").toLowerCase();
    expect(certFingerprints({ ANDROID_CERT_SHA256: `${bare}, ${PRINT}, nope` })).toEqual([PRINT]);
    const links = assetLinks({ ANDROID_CERT_SHA256: PRINT, MOBILE_APP_ID: "com.example.talent" })!;
    expect(links).toEqual([
      {
        relation: ["delegate_permission/common.handle_all_urls"],
        target: { namespace: "android_app", package_name: "com.example.talent", sha256_cert_fingerprints: [PRINT] },
      },
    ]);
  });

  it("answers JSON without a redirect, or a plain 404", async () => {
    const ok = wellKnownResponse({ a: 1 });
    expect(ok.status).toBe(200);
    expect(ok.headers.get("content-type")).toContain("application/json");
    expect(await ok.json()).toEqual({ a: 1 });
    expect(wellKnownResponse(null).status).toBe(404);
  });
});
