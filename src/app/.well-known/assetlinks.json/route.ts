import { assetLinks, wellKnownResponse } from "@/lib/app-links";

/** Lets invitation links open the Android app (see src/lib/app-links.ts). */
export const dynamic = "force-dynamic";

export function GET() {
  return wellKnownResponse(assetLinks());
}
