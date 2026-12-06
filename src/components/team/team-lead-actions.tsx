"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Trash2, UserMinus } from "lucide-react";
import { deleteTeamAction, removeTeamMemberAction } from "@/app/actions/team";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

/** The lead deletes the team, after typing its name: every member's team assessment and report go with it. */
export function DeleteTeamDialog({ teamId, name }: { teamId: string; name: string }) {
  const t = useTranslations("team.delete");
  const tc = useTranslations("common");
  const [confirm, setConfirm] = React.useState("");
  const [pending, start] = React.useTransition();
  return (
    <Dialog onOpenChange={() => setConfirm("")}>
      <DialogTrigger asChild>
        <Button variant="ghost" className="text-critical">
          <Trash2 aria-hidden />
          {t("button")}
        </Button>
      </DialogTrigger>
      <DialogContent closeLabel={tc("close")}>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            start(async () => {
              const r = await deleteTeamAction(teamId);
              if (r && !r.ok) toast.error(t("error"));
            });
          }}
        >
          <DialogHeader>
            <DialogTitle>{t("title", { team: name })}</DialogTitle>
            <DialogDescription>{t("body")}</DialogDescription>
          </DialogHeader>
          <label className="flex flex-col gap-1.5 text-sm">
            <span className="font-medium">{t("confirmLabel", { team: name })}</span>
            <Input value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="off" dir="auto" />
          </label>
          <DialogFooter>
            <Button type="submit" variant="destructive" loading={pending} disabled={confirm.trim() !== name.trim()}>{t("confirmAction")}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/** The lead removes one person: a pending invitation stops working; a member's team assessment and report are deleted. */
export function RemoveMemberButton({ teamId, memberId, name, team }: { teamId: string; memberId: string; name: string; team: string }) {
  const t = useTranslations("team.remove");
  const tc = useTranslations("common");
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [pending, start] = React.useTransition();
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={t("label", { name })}>
          <UserMinus aria-hidden />
        </Button>
      </DialogTrigger>
      <DialogContent closeLabel={tc("close")}>
        <DialogHeader>
          <DialogTitle>{t("title", { name, team })}</DialogTitle>
          <DialogDescription>{t("body")}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant="destructive"
            loading={pending}
            onClick={() =>
              start(async () => {
                const r = await removeTeamMemberAction(teamId, memberId);
                if (!r.ok) {
                  toast.error(t("error"));
                  return;
                }
                toast.success(t("done", { name }));
                setOpen(false);
                router.refresh();
              })
            }
          >
            {t("confirmAction")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
