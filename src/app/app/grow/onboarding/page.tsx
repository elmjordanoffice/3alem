import { redirect } from "next/navigation";

/** The old onboarding form is now the quick start. */
export default function GrowOnboarding() {
  redirect("/app/grow/start");
}
