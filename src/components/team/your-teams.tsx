"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { LogOut, UsersRound } from "lucide-react";
import type { MyTeam } from "@/lib/team";
import { setTeamAnswerSharingAction, withdrawFromTeamAction } from "@/app/actions/team";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/checkbox";
import { Alert } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

/** Settings → Your teams: what each team's manager sees, and leaving (D-077). */
export function YourTeams({ teams }: { teams: MyTeam[] }) {
  const t = useTranslations("settings.teams");
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("title")}</CardTitle>
        <CardDescription>{t("description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col divide-y divide-border">
          {teams.map((team) => (
            <TeamRow key={team.memberId} team={team} />
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function TeamRow({ team }: { team: MyTeam }) {
  const t = useTranslations("settings.teams");
  const tc = useTranslations("common");
  const router = useRouter();
  const [share, setShare] = React.useState(team.shareRawAnswers);
  const [saving, startSaving] = React.useTransition();
  const [leaving, startLeaving] = React.useTransition();
  const switchId = `share-${team.memberId}`;
  const hintId = `share-hint-${team.memberId}`;
  return (
    <li className="flex flex-col gap-4 py-5 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="tile-teal grid size-10 shrink-0 place-items-center rounded-tile" aria-hidden>
            <UsersRound className="size-5" strokeWidth={1.75} />
          </span>
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="text-sm font-semibold text-text" dir="auto">{team.team}</span>
            <span className="text-sm text-secondary" dir="auto">{t("lead", { manager: team.manager, org: team.organization })}</span>
          </div>
        </div>
        <Badge tone={team.status === "ASSESSED" ? "success" : "accent"}>{t(`status.${team.status}`)}</Badge>
      </div>

      <div className="flex items-start justify-between gap-4 rounded-control bg-surface-subtle p-3">
        <div className="flex flex-col gap-0.5">
          <label htmlFor={switchId} className="text-sm font-medium text-text">{t("share", { manager: team.manager })}</label>
          <span id={hintId} className="text-sm text-secondary">{share ? t("shareOn", { manager: team.manager }) : t("shareOff", { manager: team.manager })}</span>
        </div>
        <Switch
          id={switchId}
          aria-describedby={hintId}
          checked={share}
          disabled={saving}
          className="mt-0.5"
          onCheckedChange={(next) =>
            startSaving(async () => {
              const prev = share;
              setShare(next);
              const r = await setTeamAnswerSharingAction(team.memberId, next);
              if (!r.ok) {
                setShare(prev);
                toast.error(t("error"));
                return;
              }
              toast.success(next ? t("sharedOn") : t("sharedOff"));
              router.refresh();
            })
          }
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-md text-sm text-secondary">{t("withdrawHint")}</p>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="secondary" size="sm" className="text-critical">
              <LogOut className="flip-rtl" aria-hidden />
              {t("withdraw")}
            </Button>
          </DialogTrigger>
          <DialogContent closeLabel={tc("close")}>
            <DialogHeader>
              <DialogTitle>{t("confirmTitle", { team: team.team })}</DialogTitle>
              <DialogDescription>{t("confirmBody", { manager: team.manager })}</DialogDescription>
            </DialogHeader>
            {team.hasSession ? (
              <Alert tone="neutral">
                {t("keepCopy")}{" "}
                <a href="/api/me/export" download className={buttonVariants({ variant: "link" })}>{t("download")}</a>
              </Alert>
            ) : null}
            <DialogFooter>
              <Button
                variant="destructive"
                loading={leaving}
                onClick={() =>
                  startLeaving(async () => {
                    const r = await withdrawFromTeamAction(team.memberId);
                    if (!r.ok) {
                      toast.error(t("error"));
                      return;
                    }
                    toast.success(t("withdrawn", { team: team.team }));
                    router.refresh();
                  })
                }
              >
                {t("confirmAction")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </li>
  );
}
