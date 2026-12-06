import { appleAppSiteAssociation, wellKnownResponse } from "@/lib/app-links";

/** Lets invitation links open the iOS app (see src/lib/app-links.ts). */
export const dynamic = "force-dynamic";

export function GET() {
  return wellKnownResponse(appleAppSiteAssociation());
}
