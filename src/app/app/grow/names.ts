import { getLocale, getTranslations } from "next-intl/server";
import { AREA_KEYS } from "@/lib/grow/situations";

export async function growLocale(): Promise<"en" | "ar"> {
  return (await getLocale()) === "ar" ? "ar" : "en";
}

/** Short, plain names for the skill areas, as the quick start shows them. */
export async function areaNamesFor(): Promise<Record<string, string>> {
  const t = await getTranslations("grow.quick.area");
  return Object.fromEntries(AREA_KEYS.map((k) => [k, t(`${k}.name` as "communication.name")]));
}
