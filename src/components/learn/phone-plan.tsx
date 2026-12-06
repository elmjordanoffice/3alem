import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight, Smartphone } from "lucide-react";
import { appUrl } from "@/lib/hire/invitations";
import { planQuery } from "@/lib/learn/plan";
import { areaOf, subSkillOf, trackOf } from "@/lib/learn/skills";
import { qrSvg } from "@/lib/qr";

/**
 * "Keep going on your phone" (D-076), under someone's own development results
 * (Grow, or a Team member's own report; never a Hire report): the skills
 * their results point to, a QR code that opens them as a plan in the phone
 * app, and a link to read the lessons on the web. The link and the code
 * carry skill keys only.
 */
export async function PhonePlan({ skills }: { skills: string[] }) {
  const query = planQuery(skills);
  if (!query) return null;
  const t = await getTranslations("learnPlan.panel");
  const locale = (await getLocale()) === "ar" ? "ar" : "en";
  const href = `/plan?${query}`;
  const svg = await qrSvg(`${appUrl()}${href}`);
  const rows = skills.map((k) => ({ key: k, sub: subSkillOf(k), area: areaOf(k), track: trackOf(k) })).filter((r) => r.sub && r.area && r.track);
  return (
    <section aria-labelledby="phone-plan-h" className="rounded-card bg-surface p-5 shadow-card sm:p-6" data-testid="phone-plan">
      <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <h2 id="phone-plan-h" className="flex items-center gap-2 text-lg font-semibold text-text">
              <Smartphone className="size-4 text-accent-text" aria-hidden />
              {t("title")}
            </h2>
            <p className="max-w-[60ch] text-sm text-secondary">{t("body")}</p>
          </div>
          <ol className="flex flex-col divide-y divide-border rounded-control bg-surface-subtle">
            {rows.map((r, i) => (
              <li key={r.key}>
                <Link href={`${href}#${r.key}`} className="group flex items-start gap-3 rounded-control px-4 py-3 transition-colors hover:bg-surface-sunken focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent-subtle text-xs font-semibold text-accent-text tabular-nums" aria-hidden>
                    {i + 1}
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-xs font-medium text-tertiary">{r.area!.name[locale]}</span>
                    <span className="font-medium text-text">{r.sub!.name[locale]}</span>
                    <span className="text-sm text-secondary">{r.track!.lesson.takeaway[locale]}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <Link href={href} className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-accent-text underline-offset-4 hover:underline">
            {t("readHere")}
            <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
        {/* The code is for a phone's camera, so it's only offered on wider screens. */}
        <figure className="hidden w-[11rem] flex-col items-center gap-3 sm:flex">
          <div className="rounded-control bg-white p-3 ring-1 ring-black/5">
            <div role="img" aria-label={t("qrAlt")} className="size-[8.5rem] [&>svg]:size-full" dangerouslySetInnerHTML={{ __html: svg }} />
          </div>
          <figcaption className="text-center">
            <span className="block text-sm font-medium text-text">{t("scan")}</span>
            <span className="mt-1 block text-xs text-tertiary">{t("scanBody")}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
