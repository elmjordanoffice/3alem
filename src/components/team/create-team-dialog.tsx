"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Pencil, Plus } from "lucide-react";
import { DOMAINS } from "@/lib/framework/data";
import { createTeamAction, updateTeamAction } from "@/app/actions/team";
import { useLocaleSettings } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

type TeamFields = { name: string; description: string; goals: string[] };

/** Creates a team, or with `team` edits one (its lead or an org admin). */
export function CreateTeamDialog({ team }: { team?: TeamFields & { id: string } } = {}) {
  const editing = Boolean(team);
  const t = useTranslations(editing ? "team.edit" : "team.create");
  const tf = useTranslations("team.create");
  const tc = useTranslations("common");
  const router = useRouter();
  const { locale } = useLocaleSettings();
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState(team?.name ?? "");
  const [description, setDescription] = React.useState(team?.description ?? "");
  const [goals, setGoals] = React.useState<string[]>(team?.goals ?? []);
  const [pending, start] = React.useTransition();
  const submit = () =>
    start(async () => {
      if (!team) {
        await createTeamAction({ name, goals, description });
        return;
      }
      const r = await updateTeamAction(team.id, { name, goals, description });
      if (!r.ok) {
        toast.error(t("error"));
        return;
      }
      toast.success(t("saved"));
      setOpen(false);
      router.refresh();
    });
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {editing ? (
          <Button variant="secondary">
            <Pencil aria-hidden />
            {t("button")}
          </Button>
        ) : (
          <Button>
            <Plus aria-hidden />
            {t("button")}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent closeLabel={tc("close")} className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("body")}</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <Field label={tf("name")}>{({ id }) => <Input id={id} value={name} onChange={(e) => setName(e.target.value)} />}</Field>
          <Field label={tf("purpose")} hint={tf("purposeHint")} optionalLabel={tc("optional")}>
            {({ id, describedBy }) => <Textarea id={id} aria-describedby={describedBy} value={description} onChange={(e) => setDescription(e.target.value)} className="min-h-20" />}
          </Field>
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 text-sm font-medium text-text">{tf("goals")}</legend>
            <p className="text-sm text-secondary">{tf("goalsHint")}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {DOMAINS.map((d) => (
                <label key={d.key} className="flex items-center gap-2.5 rounded-control border border-border px-3 py-2 text-sm">
                  <Checkbox checked={goals.includes(d.key)} disabled={!goals.includes(d.key) && goals.length >= 4} onCheckedChange={(c) => setGoals((g) => (c ? [...g, d.key] : g.filter((x) => x !== d.key)))} />
                  {d.name[locale]}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <DialogFooter>
          <Button disabled={name.trim().length < 2} loading={pending} onClick={submit}>
            {t("submit")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
