import * as React from "react";
import { ScrollView, TextInput, useWindowDimensions, View } from "react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { BookMarked, ChevronLeft, ChevronRight, Heart, Info, KeyRound, Pencil, RotateCcw, SlidersHorizontal, type LucideIcon } from "lucide-react-native";
import { bookOf, goalLabel, lessonById, roleLabel } from "../../../../src/lib/learn";
import { DAILY_OPTIONS, stats as statsOf, streak as streakOf } from "../../../../src/lib/learn/feed";
import { useLocale, useT } from "../../i18n";
import { fonts, HIT, lift, radius, tiles as TILES, useTheme, type TileTone } from "../../theme";
import { haptic } from "../../lib/haptics";
import { Avatar } from "../../ui/avatar";
import { Button } from "../../ui/button";
import { noOutline, Segmented, Tile, useFieldStyle } from "../../ui/primitives";
import { Press } from "../../ui/press";
import { Sheet } from "../../ui/sheet";
import { T, useTypeSpec } from "../../ui/text";
import { SectionTitle, ThumbGrid, useTx } from "../parts";
import { useLearn, useLearnActions } from "../state";
import { useTabBarSpace } from "../tab-bar";
import { FEED_MAX } from "./home";

/**
 * You: an initials avatar with an optional name, four numbers that belong to
 * the reader alone (lessons read, books, day streak, practice accuracy), the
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

  const s = statsOf(progress);
  const st = streakOf(progress.days, today);
  const tiles: { tone: TileTone; value: string; label: string }[] = [
    { tone: "violet", value: n(s.lessons), label: t("lessons") },
    { tone: "blue", value: n(s.books), label: t("books") },
    { tone: "teal", value: n(st.days), label: t("streak") },
    { tone: "coral", value: s.accuracy === null ? "–" : `${n(Math.round(s.accuracy * 100))}%`, label: t("accuracy") },
  ];
  const ids = shelf === "saved" ? progress.saved : progress.liked;
  const shelfLessons = ids
    .slice()
    .reverse()
    .map((id) => lessonById(id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l))
    .map((lesson) => ({ lesson, book: bookOf(lesson) }));
  const tileW = Math.floor((colW - 12) / 2);
  const Chevron = rtl ? ChevronLeft : ChevronRight;
  const roleAndGoals = [profile.role ? tx(roleLabel(profile.role)) : null, ...profile.goals.slice(0, 2).map((g) => tx(goalLabel(g)))].filter(Boolean).join(" · ");

  return (
    <View style={{ flex: 1, backgroundColor: c.canvas, direction: dir }} testID="screen-you">
      <StatusBar style={dark ? "light" : "dark"} />
      <ScrollView contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: bottom, alignItems: "center" }} showsVerticalScrollIndicator={false}>
        <View style={{ width: colW, gap: 22 }}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
            <View style={[{ borderRadius: 40 }, lift("glow", c)]}>
              <Avatar name={profile.name || t("title")} size={76} />
            </View>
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

          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
            {tiles.map((x) => (
              <Tile key={x.label} tone={x.tone} style={{ width: tileW, padding: 16, gap: 4 }}>
                <View accessible accessibilityLabel={`${x.value} ${x.label}`}>
                  <T latin style={{ color: TILES[x.tone].text, fontFamily: fonts.sans[800], fontSize: 30, lineHeight: 36, letterSpacing: -0.8, fontVariant: ["tabular-nums"] }}>
                    {x.value}
                  </T>
                  <T variant="footnote" style={{ color: TILES[x.tone].text }}>
                    {x.label}
                  </T>
                </View>
              </Tile>
            ))}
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
              <Row icon={SlidersHorizontal} label={t("roleGoals")} value={roleAndGoals} onPress={() => router.push("/onboarding?edit=1")} chevron={Chevron} />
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
        <T variant="body">{t("aboutBody1")}</T>
        <T variant="body">{t("aboutBody2")}</T>
        <T variant="body" tone="secondary">
          {t("aboutBody3")}
        </T>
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
