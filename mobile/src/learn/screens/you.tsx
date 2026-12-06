import * as React from "react";
import { ScrollView, TextInput, useWindowDimensions, View } from "react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BookMarked, ChevronLeft, ChevronRight, Crosshair, Heart, Info, KeyRound, Pencil, RotateCcw, SlidersHorizontal, Target, type LucideIcon } from "lucide-react-native";
import { roleLabel } from "../../../../src/lib/learn";
import { DAILY_OPTIONS, stats as statsOf, streak as streakOf } from "../../../../src/lib/learn/feed";
import { areaProgress, pathAreas, skillStatus } from "../../../../src/lib/learn/path";
import { ALL_TRACKS } from "../../../../src/lib/learn/skills";
import { useLocale, useT } from "../../i18n";
import { HIT, lift, radius, useTheme, type TileTone } from "../../theme";
import { haptic } from "../../lib/haptics";
import { Avatar } from "../../ui/avatar";
import { Button } from "../../ui/button";
import { noOutline, Segmented, useFieldStyle } from "../../ui/primitives";
import { Press } from "../../ui/press";
import { Sheet } from "../../ui/sheet";
import { T, useTypeSpec } from "../../ui/text";
import { areaByKey, areaLook, originOf } from "../areas";
import { AreaAvatar, ProgressBar, SectionTitle, ThumbGrid, useTx } from "../parts";
import { useAreaLine, useAreaShort } from "../skill-parts";
import { useLearn, useLearnActions } from "../state";
import { useTabBarSpace } from "../tab-bar";
import { inkOf } from "../tones";
import { FEED_MAX } from "./home";
import { Ambient } from "../../ui/ambient";

/**
 * You: an initials avatar with an optional name, four numbers that belong to
 * the person alone (skills learned, sub-skills at Proficient or above, day
 * streak, practice accuracy), their skill areas with progress (and, for a
 * profile saved before skills existed, an offer to choose a focus), the
 * lessons they saved and liked, and the settings. Nothing here is social:
 * there are no followers and no counts from anyone else.
 */
export function You() {
  const { c, dark, pref, setPref } = useTheme();
  const { locale, setLocale, dir, rtl, n } = useLocale();
  const tx = useTx();
  const t = useT("mobile.learn.you");
  const tc = useT("mobile.learn.common");
  const insets = useSafeAreaInsets();
  const bottom = useTabBarSpace();
  const { width } = useWindowDimensions();
  const { profile, progress, today } = useLearn();
  const actions = useLearnActions();
  const colW = Math.min(width, FEED_MAX) - 32;
  const [shelf, setShelf] = React.useState<"saved" | "liked">("saved");
  const [nameOpen, setNameOpen] = React.useState(false);
  const [aboutOpen, setAboutOpen] = React.useState(false);
  const [resetOpen, setResetOpen] = React.useState(false);

  const short = useAreaShort();
  const line = useAreaLine();
  const s = statsOf(progress);
  const st = streakOf(progress.days, today);
  const statuses = ALL_TRACKS.map((tr) => skillStatus(progress, tr.skill));
  const tiles: { tone: TileTone; value: string; label: string }[] = [
    { tone: "violet", value: n(statuses.filter((x) => x.learned).length), label: t("skills") },
    { tone: "blue", value: n(statuses.filter((x) => x.level >= 3).length), label: t("proficient") },
    { tone: "teal", value: n(st.days), label: t("streak") },
    { tone: "coral", value: s.accuracy === null ? "–" : `${n(Math.round(s.accuracy * 100))}%`, label: t("accuracy") },
  ];
  const focus = profile.focus ?? [];
  // Your areas: the ones you focus on and any you've started; with neither, the first three of your path.
  const order = pathAreas(profile);
  const started = order.filter((k) => focus.includes(k) || areaProgress(progress, k).learned > 0);
  const yourAreas = started.length ? started : order.slice(0, 3);
  const ids = shelf === "saved" ? progress.saved : progress.liked;
  const shelfLessons = ids
    .slice()
    .reverse()
    .map((id) => originOf(id))
    .filter((o): o is NonNullable<typeof o> => Boolean(o))
    .map((o) => ({ lesson: o.lesson, look: o.look }));
  const Chevron = rtl ? ChevronLeft : ChevronRight;
  const roleAndFocus = [profile.role ? tx(roleLabel(profile.role)) : null, ...focus.map(short)].filter(Boolean).join(" · ");

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-you">
      <Ambient />
      <StatusBar style={dark ? "light" : "dark"} />
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: bottom, alignItems: "center" }} showsVerticalScrollIndicator={false}>
        <View style={{ width: colW, gap: 22 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
            <Avatar name={profile.name || t("title")} size={72} />
            <View style={{ flex: 1, gap: 4 }}>
              <T variant="title" numberOfLines={1} accessibilityRole="header">
                {profile.name || t("title")}
              </T>
              <Press onPress={() => setNameOpen(true)} depth={0.97} accessibilityLabel={profile.name ? t("editName") : t("addName")} style={{ flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "flex-start", minHeight: 32 }}>
                <Pencil size={14} color={c.accentText} strokeWidth={2.2} />
                <T variant="subhead" tone="accentText">
                  {profile.name ? t("editName") : t("addName")}
                </T>
              </Press>
            </View>
          </View>

          <View style={[{ borderRadius: radius.card, backgroundColor: c.surface, flexDirection: "row", flexWrap: "wrap" }, lift("card", c)]}>
            {tiles.map((x, i) => (
              <View
                key={x.label}
                accessible
                accessibilityLabel={`${x.value} ${x.label}`}
                style={{ width: "50%", paddingVertical: 16, paddingHorizontal: 18, gap: 2, borderColor: c.hairline, borderTopWidth: i >= 2 ? 1 : 0, borderStartWidth: i % 2 ? 1 : 0 }}
              >
                <T variant="displayMd" latin style={{ fontVariant: ["tabular-nums"] }}>
                  {x.value}
                </T>
                <T variant="footnote" tone="secondary">
                  {x.label}
                </T>
              </View>
            ))}
          </View>

          {!focus.length ? (
            <View style={[{ borderRadius: radius.card, backgroundColor: c.surface, padding: 18, gap: 12 }, lift("card", c)]} testID="focus-prompt">
              <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
                <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: c.accentSubtle, alignItems: "center", justifyContent: "center" }}>
                  <Crosshair size={20} color={c.text} strokeWidth={2.2} />
                </View>
                <T variant="headline" style={{ flex: 1 }}>
                  {t("focusTitle")}
                </T>
              </View>
              <T variant="callout" tone="secondary">
                {t("focusBody")}
              </T>
              <Button variant="action" size="md" label={t("focusCta")} onPress={() => router.push("/onboarding?edit=1&step=2")} full testID="focus-prompt-cta" />
            </View>
          ) : null}

          <View style={{ gap: 12 }}>
            <SectionTitle>{t("areas")}</SectionTitle>
            <View style={[{ borderRadius: radius.card, backgroundColor: c.surface, overflow: "hidden" }, lift("card", c)]}>
              {yourAreas.map((k, i) => {
                const area = areaByKey(k);
                if (!area) return null;
                const p = areaProgress(progress, k);
                return (
                  <React.Fragment key={k}>
                    {i ? <Divider /> : null}
                    <Press onPress={() => router.push(`/area/${k}`)} depth={0.99} accessibilityLabel={`${tx(area.name)}. ${line(p)}`} testID={`you-area-${k}`} style={{ flexDirection: "row", alignItems: "center", gap: 14, minHeight: 70, paddingHorizontal: 14, paddingVertical: 10 }}>
                      <AreaAvatar areaKey={k} size={42} />
                      <View style={{ flex: 1, gap: 4 }}>
                        <T variant="headline" numberOfLines={1}>
                          {tx(area.name)}
                        </T>
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                          <ProgressBar progress={p.share} color={inkOf(areaLook(k).tone, c)} track={c.surfaceSunken} height={4} style={{ flex: 1, maxWidth: 96 }} />
                          <T variant="footnote" tone="secondary" numberOfLines={1} style={{ flexShrink: 1 }}>
                            {line(p)}
                          </T>
                        </View>
                      </View>
                      <Chevron size={18} color={c.tertiary} />
                    </Press>
                  </React.Fragment>
                );
              })}
            </View>
          </View>

          <View style={{ gap: 14 }}>
            <Segmented
              label={`${t("saved")} / ${t("liked")}`}
              value={shelf}
              onChange={setShelf}
              options={[
                { value: "saved", label: t("saved") },
                { value: "liked", label: t("liked") },
              ]}
            />
            {shelfLessons.length ? (
              <ThumbGrid lessons={shelfLessons} width={colW} seen={progress.seen} onOpen={(id) => router.push(`/lesson/${id}`)} />
            ) : (
              <View style={{ alignItems: "center", gap: 10, paddingVertical: 26, borderRadius: radius.card, backgroundColor: c.surfaceSubtle }}>
                {shelf === "saved" ? <BookMarked size={26} color={c.tertiary} strokeWidth={1.8} /> : <Heart size={26} color={c.tertiary} strokeWidth={1.8} />}
                <T variant="subhead" tone="secondary" align="center">
                  {shelf === "saved" ? t("savedEmpty") : t("likedEmpty")}
                </T>
              </View>
            )}
          </View>

          <View style={{ gap: 12 }}>
            <SectionTitle>{t("settings")}</SectionTitle>
            <View style={[{ borderRadius: radius.card, backgroundColor: c.surface, overflow: "hidden" }, lift("card", c)]}>
              <Row icon={SlidersHorizontal} label={t("roleFocus")} value={roleAndFocus} onPress={() => router.push("/onboarding?edit=1")} chevron={Chevron} testID="you-role-focus" />
              <Divider />
              <View style={{ padding: 16, gap: 10 }}>
                <T variant="headline">{t("daily")}</T>
                <Segmented
                  label={t("daily")}
                  value={String(profile.daily)}
                  onChange={(v) => actions.setProfile({ daily: Number(v) })}
                  options={DAILY_OPTIONS.map((d) => ({ value: String(d), label: n(d) }))}
                />
              </View>
              <Divider />
              <View style={{ padding: 16, gap: 10 }}>
                <T variant="headline">{t("language")}</T>
                <Segmented
                  label={t("language")}
                  value={locale}
                  onChange={(l) => setLocale(l)}
                  options={[
                    { value: "en", label: "English", lang: "en" },
                    { value: "ar", label: "العربية", lang: "ar" },
                  ]}
                />
              </View>
              <Divider />
              <View style={{ padding: 16, gap: 10 }}>
                <T variant="headline">{t("theme")}</T>
                <Segmented
                  label={t("theme")}
                  value={pref}
                  onChange={(v) => setPref(v)}
                  options={[
                    { value: "system", label: t("system") },
                    { value: "light", label: t("light") },
                    { value: "dark", label: t("dark") },
                  ]}
                />
              </View>
            </View>

            <View style={[{ borderRadius: radius.card, backgroundColor: c.surface, overflow: "hidden" }, lift("card", c)]}>
              {profile.plan?.length ? (
                <>
                  <Row icon={Target} label={t("plan")} value={t("planHint", { count: profile.plan.length })} onPress={() => router.push(`/plan?s=${profile.plan!.join(",")}`)} chevron={Chevron} testID="you-plan" />
                  <Divider />
                </>
              ) : null}
              <Row icon={KeyRound} label={t("invitation")} value={t("invitationHint")} onPress={() => router.push("/invite")} chevron={Chevron} testID="you-invitation" />
              <Divider />
              <Row icon={Info} label={t("about")} onPress={() => setAboutOpen(true)} chevron={Chevron} />
              <Divider />
              <Row icon={RotateCcw} label={t("reset")} onPress={() => setResetOpen(true)} danger />
            </View>
            <T variant="footnote" tone="tertiary" align="center" style={{ marginTop: 4 }}>
              {t("privacy")}
            </T>
          </View>
        </View>
      </ScrollView>

      <NameSheet visible={nameOpen} onClose={() => setNameOpen(false)} initial={profile.name} onSave={(name) => actions.setProfile({ name })} />

      <Sheet visible={aboutOpen} onClose={() => setAboutOpen(false)} title={t("about")}>
        <View style={{ gap: 4 }}>
          <T variant="headline">{t("aboutSkills")}</T>
          <T variant="body">{t("aboutBody1")}</T>
        </View>
        <View style={{ gap: 4 }}>
          <T variant="headline">{t("aboutBooks")}</T>
          <T variant="body">{t("aboutBody2")}</T>
          <T variant="body" tone="secondary">
            {t("aboutBody3")}
          </T>
        </View>
        <View style={{ gap: 4 }}>
          <T variant="headline">{t("aboutLevels")}</T>
          <T variant="body">{t("aboutBody4")}</T>
        </View>
      </Sheet>

      <Sheet
        visible={resetOpen}
        onClose={() => setResetOpen(false)}
        title={t("resetTitle")}
        subtitle={t("resetBody")}
        footer={
          <View style={{ gap: 10 }}>
            <Button
              variant="action"
              label={t("resetConfirm")}
              onPress={() => {
                haptic.boundary();
                actions.reset();
                setResetOpen(false);
              }}
              full
              testID="reset-confirm"
            />
            <Button variant="ghost" size="md" label={tc("cancel")} onPress={() => setResetOpen(false)} full />
          </View>
        }
      >
        <View />
      </Sheet>
    </View>
  );
}

function Divider() {
  const { c } = useTheme();
  return <View style={{ height: 1, backgroundColor: c.hairline, marginStart: 16 }} />;
}

function Row({ icon: Icon, label, value, onPress, chevron: Chevron, danger, testID }: { icon: LucideIcon; label: string; value?: string; onPress: () => void; chevron?: LucideIcon; danger?: boolean; testID?: string }) {
  const { c } = useTheme();
  return (
    <Press onPress={onPress} depth={0.99} accessibilityLabel={value ? `${label}, ${value}` : label} testID={testID} style={{ flexDirection: "row", alignItems: "center", gap: 14, minHeight: 58, paddingHorizontal: 16, paddingVertical: 10 }}>
      <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: danger ? c.criticalSubtle : c.accentSubtle, alignItems: "center", justifyContent: "center" }}>
        <Icon size={17} color={danger ? c.critical : c.accentText} strokeWidth={2.2} />
      </View>
      <View style={{ flex: 1, gap: 1 }}>
        <T variant="headline" style={danger ? { color: c.critical } : undefined}>
          {label}
        </T>
        {value ? (
          <T variant="footnote" tone="secondary" numberOfLines={1}>
            {value}
          </T>
        ) : null}
      </View>
      {Chevron ? <Chevron size={18} color={c.tertiary} /> : null}
    </Press>
  );
}

function NameSheet({ visible, onClose, initial, onSave }: { visible: boolean; onClose: () => void; initial: string; onSave: (name: string) => void }) {
  const { c, dark } = useTheme();
  const t = useT("mobile.learn.you");
  const tc = useT("mobile.learn.common");
  const spec = useTypeSpec("body");
  const [name, setName] = React.useState(initial);
  const [focused, setFocused] = React.useState(false);
  const field = useFieldStyle(focused);
  React.useEffect(() => {
    if (visible) setName(initial);
  }, [visible, initial]);
  const save = () => {
    onSave(name.trim());
    haptic.success();
    onClose();
  };
  return (
    <Sheet visible={visible} onClose={onClose} title={t("name")} subtitle={t("nameHint")} footer={<Button variant="action" label={tc("save")} onPress={save} full />}>
      <TextInput
        value={name}
        onChangeText={setName}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onSubmitEditing={save}
        placeholder={t("name")}
        placeholderTextColor={c.tertiary}
        accessibilityLabel={t("name")}
        maxLength={40}
        autoFocus
        returnKeyType="done"
        selectionColor={c.accent}
        keyboardAppearance={dark ? "dark" : "light"}
        style={{ minHeight: HIT + 10, paddingHorizontal: 16 - (field.borderWidth - 1), borderRadius: radius.field, ...field, color: c.text, fontFamily: spec.family, fontSize: 17, textAlign: "auto", writingDirection: "auto", ...noOutline } as object}
      />
    </Sheet>
  );
}
