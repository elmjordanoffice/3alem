import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Building2, Layers } from "lucide-react";
import { requireViewer } from "@/lib/auth/session";
import { PageContainer, PageHeader } from "@/components/app/page-header";
import { AccountSettings } from "@/components/app/account-settings";
import { DataRights } from "@/components/app/data-rights";
import { YourTeams } from "@/components/team/your-teams";
import { myTeams } from "@/lib/team";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("settings");
  return { title: t("title") };
}

export default async function SettingsPage() {
  const viewer = await requireViewer();
  const t = await getTranslations("settings");
  const tl = await getTranslations("legal.links");
  const textSize = (await cookies()).get("AALIM_TEXT_SIZE")?.value === "large" ? "large" : "default";
  const teams = await myTeams(viewer.user.id);
  return (
    <PageContainer className="max-w-3xl">
      <PageHeader title={t("title")} description={t("description")} />
      {/* The organisation and the framework live here, so the main menu stays short. */}
      <ul className="mb-6 grid gap-3 sm:grid-cols-2">
        {[
          ...(viewer.activeOrganization ? [{ href: "/app/org", icon: Building2, title: t("places.org.title"), body: t("places.org.body", { org: viewer.activeOrganization.name }) }] : []),
          { href: "/app/framework", icon: Layers, title: t("places.framework.title"), body: t("places.framework.body") },
        ].map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group flex h-full items-center gap-4 rounded-card bg-surface p-4 shadow-card transition-[box-shadow] hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-focus">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-sunken text-secondary">
                <l.icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-text">{l.title}</span>
                <span className="mt-0.5 block text-sm text-secondary">{l.body}</span>
              </span>
              <ArrowRight className="size-4 shrink-0 text-tertiary flip-rtl" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
      <AccountSettings
        name={viewer.user.name}
        email={viewer.user.email}
        locale={viewer.user.locale}
        numerals={viewer.user.numerals}
        textSize={textSize}
      />
      {/* Team consent can be changed or withdrawn here, as the consent screen promises (D-077). */}
      {teams.length ? (
        <div id="teams" className="mt-6 scroll-mt-24">
          <YourTeams teams={teams} />
        </div>
      ) : null}
      <div className="mt-6">
        <DataRights email={viewer.user.email} />
      </div>
      <nav aria-label={tl("navLabel")} className="mt-8 border-t border-border pt-5">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {(["privacy", "terms", "ai", "security"] as const).map((k) => (
            <li key={k}>
              <Link href={`/${k}`} className="text-secondary underline-offset-4 hover:text-text hover:underline">
                {tl(k)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </PageContainer>
  );
}
