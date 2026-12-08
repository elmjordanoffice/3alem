import { getTranslations } from "next-intl/server";
import { requireViewer, viewerCan } from "@/lib/auth/session";
import { AppShell, type ShellNavItem } from "@/components/app/app-shell";
import type { CommandPage } from "@/components/app/command-menu";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireViewer();
  const t = await getTranslations("shell");
  const org = viewer.activeOrganization;
  const can = (p: Parameters<typeof viewerCan>[1]) => Boolean(org) && viewerCan(viewer, p);

  // Four places, named for what people come to do: hire, grow, lead a team, change settings.
  // Organisation and the competency framework live under Settings.
  const hiring = can("assessment.view");
  const main: ShellNavItem[] = [];
  if (hiring) main.push({ href: "/app", labelKey: "hiring", icon: "assessments", match: ["/app/assessments", "/app/reports"] });
  main.push({ href: "/app/grow", labelKey: "grow", icon: "grow", match: ["/app/me"] });
  if (can("team.view")) main.push({ href: "/app/teams", labelKey: "team", icon: "teams" });
  main.push({ href: "/app/settings", labelKey: "settings", icon: "settings", match: ["/app/org", "/app/framework"] });
  if (viewer.user.isPlatformAdmin) main.push({ href: "/app/admin", labelKey: "admin", icon: "admin" });

  const nav = [{ sectionKey: "main", items: main }];

  // Everything reachable, for the command menu.
  const section = { grow: t("nav.grow"), org: org?.name ?? t("nav.organization"), admin: t("nav.admin") };
  const pages: CommandPage[] = [
    ...main.filter((i) => i.href !== "/app/settings" && i.href !== "/app/admin").map((i) => ({ href: i.href, label: t(`nav.${i.labelKey}`) })),
    ...(hiring ? [{ href: "/app/assessments", label: t("nav.assessments"), section: t("nav.hiring") }] : []),
    { href: "/app/grow/today", label: t("nav.today"), section: section.grow },
    { href: "/app/grow/check", label: t("nav.check"), section: section.grow },
    { href: "/app/grow/coach", label: t("nav.coach"), section: section.grow },
    { href: "/app/grow/practice", label: t("nav.cases"), section: section.grow },
    { href: "/app/grow/progress", label: t("nav.progress"), section: section.grow },
    { href: "/app/settings", label: t("nav.settings") },
    { href: "/app/framework", label: t("nav.framework"), section: t("nav.settings") },
    ...(org ? [{ href: "/app/org", label: t("nav.organization"), section: t("nav.settings") }, { href: "/app/org/members", label: t("nav.members"), section: section.org }] : []),
    ...(can("framework.edit") ? [{ href: "/app/org/library", label: t("nav.library"), section: section.org }] : []),
    ...(can("fairness.view") ? [{ href: "/app/org/fairness", label: t("nav.fairness"), section: section.org }] : []),
    ...(can("org.settings") ? [{ href: "/app/org/integrations", label: t("nav.integrations"), section: section.org }, { href: "/app/org/settings", label: t("nav.orgSettings"), section: section.org }] : []),
    ...(can("audit.view") ? [{ href: "/app/org/audit", label: t("nav.audit"), section: section.org }] : []),
    ...(viewer.user.isPlatformAdmin ? [{ href: "/app/admin", label: t("nav.admin") }, { href: "/app/admin/items", label: t("nav.items"), section: section.admin }] : []),
  ];

  return (
    <AppShell
      user={{ name: viewer.user.name, email: viewer.user.email }}
      organizations={viewer.memberships.map((m) => ({ id: m.organizationId, name: m.organizationName }))}
      activeOrganizationId={org?.id ?? null}
      nav={nav}
      commandPages={pages}
      canCreateAssessment={can("assessment.create")}
    >
      {children}
    </AppShell>
  );
}
