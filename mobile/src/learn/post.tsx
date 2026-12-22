import * as React from "react";
import { Platform, StyleSheet, View } from "react-native";
import { router } from "expo-router";
import Animated, { Easing, FadeIn, FadeOut, interpolate, ReduceMotion, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from "react-native-reanimated";
import { Bookmark, BookOpen, Check, ChevronDown, ChevronsUp, Ellipsis, Heart, Library, Send, ShieldCheck, Target } from "lucide-react-native";
import type { Book, Lesson } from "../../../src/lib/learn";
import type { DomainDef, SubSkillDef } from "../../../src/lib/framework/types";
import { text, trackOf, type PracticeLevel } from "../../../src/lib/learn/skills";
import { useLocale, useT } from "../i18n";
import { GUTTER, HIT, radius, spring, useTheme } from "../theme";
import { haptic } from "../lib/haptics";
import { Burst } from "../ui/motion";
import { GlassSurface } from "../ui/glass";
import { Press } from "../ui/press";
import { Sheet } from "../ui/sheet";
import { hairline } from "../ui/primitives";
import { T } from "../ui/text";
import { areaLook, type SlideSource } from "./areas";
import { announceSlide, Carousel, type CarouselHandle } from "./carousel";
import { AreaAvatar, BookAvatar, useFamily, useTx } from "./parts";
import { PracticeCard, useBookPractice, useSkillPractice } from "./practice";
import { LevelChip } from "./skill-parts";
import { shareText } from "./share";
import { SlideView, slideText } from "./slides";
import { useLearnActions } from "./state";

/** Space between a post's cards and the screen's sides. */
export const POST_INSET = GUTTER;
export const POST_RADIUS = radius.card;
/** Half the space around a 25pt icon in its 44pt target: icons sit on the post's edge, their targets reach past it. */
const ICON_BLEED = (HIT - 25) / 2;

export interface LessonPostProps {
  lesson: Lesson;
  /** A book lesson: its book. */
  book?: Book;
  /** A skill lesson: its area and sub-skill (from the framework), and the person's practice level in it. */
  area?: DomainDef;
  sub?: SubSkillDef;
  level?: 0 | PracticeLevel;
  /** In the path, a book lesson that builds a skill being learned: that sub-skill's name ("From the library · builds …"). */
  builds?: string;
  /** The row the post spans (the screen, or the feed's column on a wide screen). */
  rowWidth: number;
  liked: boolean;
  saved: boolean;
  seen: boolean;
  tried: boolean;
  /** The option chosen in today's practice for this lesson, if any. */
  answer?: number;
}

/**
 * A lesson as a post: where it comes from at the top (a skill lesson: the
 * area's avatar, the area and the sub-skill, a level chip; a book lesson: the
 * book), the slides as a carousel of 4:5 cards with a counter and dots,
 * double tap to like, then like, practise, share and save, and the takeaway
 * as the caption. There are no counts of any kind: a like is for the reader
 * alone.
 *
 * Learned when the last slide is reached (a skill lesson's id is its sub-skill
 * key). Memoised: the feed re-renders a post only when its own state changes.
 */
export const LessonPost = React.memo(function LessonPost({ lesson, book, area, sub, level = 0, builds, rowWidth, liked, saved, seen, tried, answer }: LessonPostProps) {
  const skill = React.useMemo(() => (area && sub ? { area, sub, level } : undefined), [area, sub, level]);
  const { c } = useTheme();
  const tx = useTx();
  const { rtl } = useLocale();
  const t = useT("mobile.learn.post");
  const tp = useT("mobile.learn.practice");
  const tl = useT("mobile.learn.levels");
  const actions = useLearnActions();
  const bookProps = useBookPractice();
  const skillProps = useSkillPractice();
  const count = lesson.slides.length;
  const source = React.useMemo<SlideSource | undefined>(() => (skill ? { tone: areaLook(skill.area.key).tone, title: text(skill.area.name) } : book), [skill, book]);
  const owner = skill ? tx(skill.sub.name) : tx(book?.title);
  const cardW = rowWidth - POST_INSET * 2;
  const cardH = Math.round((cardW * 5) / 4);
  const [index, setIndex] = React.useState(0);
  const [menu, setMenu] = React.useState(false);
  const [practice, setPractice] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const carousel = React.useRef<CarouselHandle>(null);
  const title = tx(lesson.title);

  const onIndex = React.useCallback(
    (i: number) => {
      setIndex(i);
      if (i === count - 1) actions.read(lesson.id);
    },
    [count, actions, lesson.id],
  );
  React.useEffect(() => {
    if (index) announceSlide(t("slideOf", { n: index + 1, total: count }));
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  // The heart that blooms where you double tap.
  const heart = useSharedValue(0);
  const burst = useSharedValue(0);
  const [tapAt, setTapAt] = React.useState({ x: cardW / 2, y: cardH / 2 });
  const { reduceMotion } = useTheme();
  const like = React.useCallback(
    (x: number, y: number) => {
      setTapAt({ x: Math.max(60, Math.min(cardW - 60, x)), y: Math.max(60, Math.min(cardH - 60, y)) });
      haptic.settle();
      if (!liked) actions.toggleLike(lesson.id);
      heart.value = 0;
      // Under reduced motion the heart only fades in and out (ReduceMotion.Never: the fade itself must still play).
      heart.value = reduceMotion ? withSequence(withTiming(1, { duration: 160, reduceMotion: ReduceMotion.Never }), withTiming(1, { duration: 500, reduceMotion: ReduceMotion.Never }), withTiming(2, { duration: 220, reduceMotion: ReduceMotion.Never })) : withSequence(withSpring(1, spring.pop), withTiming(1, { duration: 420 }), withTiming(2, { duration: 260, easing: Easing.in(Easing.quad) }));
      if (!reduceMotion) {
        burst.value = 0;
        burst.value = withTiming(1, { duration: 850, easing: Easing.out(Easing.quad) });
      }
    },
    [liked, actions, lesson.id, heart, burst, reduceMotion, cardW, cardH],
  );
  const heartStyle = useAnimatedStyle(() => {
    const v = heart.value;
    if (v <= 0 || v >= 2) return { opacity: 0, transform: [{ scale: 0.4 }] };
    if (reduceMotion) return { opacity: v <= 1 ? v : 2 - v, transform: [{ scale: 1 }] };
    return { opacity: v <= 1 ? Math.min(1, v * 1.6) : 2 - v, transform: [{ scale: v <= 1 ? 0.4 + 0.6 * v : 1 + (v - 1) * 0.25 }, { translateY: v > 1 ? -(v - 1) * 26 : 0 }] };
  });

  const share = React.useCallback(async () => {
    setMenu(false);
    const from = skill ? t("shareSkill", { skill: tx(skill.sub.name) }) : t("shareFrom", { book: tx(book?.title), author: book?.author ?? "" });
    const message = `${title}\n\n${tx(lesson.takeaway)}\n\n${from}, ${t("shareVia")}`;
    const r = await shareText(message, title);
    if (r === "copied") {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }, [t, tx, book, skill, title, lesson.takeaway]);

  const onTry = React.useCallback(() => actions.tryIt(lesson.id), [actions, lesson.id]);
  const renderSlide = React.useCallback(
    (i: number) => <SlideView slide={lesson.slides[i]!} book={source} seed={lesson.id} width={cardW} height={cardH} tried={tried} onTry={onTry} />,
    [lesson, source, cardW, cardH, tried, onTry],
  );

  const current = lesson.slides[index];
  const onTone = current?.kind === "cover" || current?.kind === "rule" || current?.kind === "apply";
  const value = `${t("slideOf", { n: index + 1, total: count })}. ${current ? slideText(current, tx) : ""}`;
  const openOwner = () => {
    setMenu(false);
    if (skill) router.push(`/skill/${skill.sub.key}`);
    else if (book) router.push(`/book/${book.id}`);
  };
  // The practise sheet: a skill lesson's Developing level, or the book lesson's question.
  const track = skill ? trackOf(skill.sub.key) : undefined;
  const practiceProps = skill ? (track ? skillProps(track, 2, false) : null) : bookProps(lesson, book, false);

  const minutes = t("minutes", { count: lesson.minutes });
  // Beside a long skill name on a narrow phone, the minutes step aside rather than hang on a line of their own.
  const roomForMinutes = owner.length + minutes.length + 3 <= (cardW - 185) / 5.6;

  return (
    <View style={{ width: rowWidth, gap: 10 }} testID={`post-${lesson.id}`}>
      {builds ? (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: POST_INSET, marginBottom: -2 }} testID={`library-${lesson.id}`}>
          <Library size={15} color={c.secondary} strokeWidth={2.2} />
          <T variant="footnote" tone="secondary" numberOfLines={1} style={{ flex: 1 }}>
            {t("fromLibrary", { skill: builds })}
          </T>
        </View>
      ) : null}
      {skill ? (
        /* The skill: its area, the sub-skill, and where you are in it */
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: POST_INSET }}>
          <Press onPress={openOwner} depth={0.97} accessibilityLabel={`${tx(skill.area.name)}, ${owner}. ${t("openSkill")}`} style={{ flexDirection: "row", alignItems: "center", gap: 10, flex: 1, minHeight: HIT }}>
            <AreaAvatar areaKey={skill.area.key} size={36} />
            <View style={{ flex: 1, gap: 1 }}>
              <T variant="subhead" numberOfLines={2}>
                <BookTitle text={tx(skill.area.name)} variant="subhead" />
              </T>
              {/* One run of text, so a long name wraps instead of being cut. */}
              <T variant="footnote" tone="secondary" numberOfLines={2}>
                {owner}
                {roomForMinutes ? (
                  <T variant="footnote" tone="tertiary">
                    {` · ${minutes}`}
                  </T>
                ) : null}
              </T>
            </View>
          </Press>
          <LevelChip level={skill.level} learned={seen} areaKey={skill.area.key} />
          <Press onPress={() => setMenu(true)} accessibilityLabel={t("more")} depth={0.9} style={{ width: HIT, height: HIT, alignItems: "center", justifyContent: "center", marginStart: -4, marginEnd: -11 }}>
            <Ellipsis size={22} color={c.secondary} strokeWidth={2.2} />
          </Press>
        </View>
      ) : (
        /* The book */
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingHorizontal: POST_INSET }}>
          <Press onPress={openOwner} depth={0.97} accessibilityLabel={`${tx(book?.title)}, ${book?.author ?? ""}. ${t("openBook")}`} style={{ flexDirection: "row", alignItems: "center", gap: 10, flex: 1, minHeight: HIT }}>
            <BookAvatar book={book} size={36} ring="seen" />
            <View style={{ flex: 1, gap: 1 }}>
              <T variant="subhead" numberOfLines={2}>
                <BookTitle text={tx(book?.title)} variant="subhead" />
              </T>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
                <T variant="footnote" tone="tertiary" latin numberOfLines={1} style={{ flexShrink: 1 }}>
                  {book?.author}
                </T>
                <T variant="footnote" tone="tertiary">
                  ·
                </T>
                <T variant="footnote" tone="tertiary" numberOfLines={1}>
                  {t("minutes", { count: lesson.minutes })}
                </T>
                {seen ? (
                  <View style={{ flexDirection: "row", alignItems: "center", gap: 3 }} accessibilityLabel={t("read")}>
                    <T variant="footnote" tone="tertiary">
                      ·
                    </T>
                    <Check size={13} color={c.success} strokeWidth={3} />
                  </View>
                ) : null}
              </View>
            </View>
          </Press>
          <Press onPress={() => setMenu(true)} accessibilityLabel={t("more")} depth={0.9} style={{ width: HIT, height: HIT, alignItems: "center", justifyContent: "center", marginEnd: -11 }}>
            <Ellipsis size={22} color={c.secondary} strokeWidth={2.2} />
          </Press>
        </View>
      )}

      {/* The slides */}
      <View style={{ width: rowWidth, height: cardH }}>
        <Carousel
          ref={carousel}
          count={count}
          rowWidth={rowWidth}
          inset={POST_INSET}
          height={cardH}
          radius={POST_RADIUS}
          renderSlide={renderSlide}
          onIndexChange={onIndex}
          onDoubleTap={like}
          label={title}
          valueText={value}
          extraAction={current?.kind === "apply" && !tried ? { label: t("tryIt"), run: onTry } : null}
          background={c.surface}
          testID={`carousel-${lesson.id}`}
        />
        <View pointerEvents="none" style={{ position: "absolute", top: 12, end: POST_INSET + 12 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          {/* A small glass pill: clear over the coloured slides, regular over paper. */}
          <GlassSurface variant={onTone ? "clear" : "regular"} shadow={false} radius={14} style={{ paddingHorizontal: 11, height: 28, alignItems: "center", justifyContent: "center" }}>
            <T latin variant="caption" style={{ color: onTone ? "#FFFFFF" : c.text, fontVariant: ["tabular-nums"], letterSpacing: 0.3 }}>{`${index + 1}/${count}`}</T>
          </GlassSurface>
        </View>
        {/* The tap point is physical (from the card's left edge); the box starts at the reading start, then a transform
            (which never mirrors) carries it there. */}
        <View pointerEvents="none" style={{ position: "absolute", top: 0, start: 0, width: 96, height: 96, alignItems: "center", justifyContent: "center", transform: [{ translateX: POST_INSET + tapAt.x - 48 - (rtl ? rowWidth - 96 : 0) }, { translateY: tapAt.y - 48 }] }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <View style={{ position: "absolute", left: 34, top: 34 }}>
            <Burst t={burst} size={28} color={c.signal} />
          </View>
          <Animated.View style={heartStyle}>
            <Heart size={92} color="#FFFFFF" fill="#FFFFFF" strokeWidth={1} />
          </Animated.View>
        </View>
        {copied ? (
          <Animated.View entering={FadeIn.duration(160)} exiting={FadeOut.duration(200)} pointerEvents="none" style={{ position: "absolute", bottom: 16, alignSelf: "center", paddingHorizontal: 14, height: 36, borderRadius: radius.control, backgroundColor: "rgba(28,27,34,0.88)", alignItems: "center", justifyContent: "center" }}>
            <T variant="footnote" style={{ color: "#FFFFFF" }} accessibilityLiveRegion="polite">
              {t("copied")}
            </T>
          </Animated.View>
        ) : null}
        {Platform.OS === "web" ? (
          <T accessibilityLiveRegion="polite" style={styles.srOnly}>
            {index ? t("slideOf", { n: index + 1, total: count }) : ""}
          </T>
        ) : null}
      </View>

      {/* Actions, and the dots between them */}
      <View style={{ flexDirection: "row", alignItems: "center", paddingHorizontal: POST_INSET - ICON_BLEED, minHeight: HIT }}>
        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
          <LikeButton liked={liked} onPress={() => actions.toggleLike(lesson.id)} label={t("like")} />
          <ActionIcon icon={Target} label={t("practise")} onPress={() => setPractice(true)} />
          <ActionIcon icon={Send} label={t("share")} onPress={() => void share()} flip />
        </View>
        <Dots count={count} index={index} />
        <View style={{ flex: 1, alignItems: "flex-end" }}>
          <SaveButton saved={saved} onPress={() => actions.toggleSave(lesson.id)} label={t("save")} />
        </View>
      </View>

      {/* The caption */}
      <View style={{ paddingHorizontal: POST_INSET, gap: 10 }}>
        <T variant="callout">
          <BookTitle text={owner} />
          {"  "}
          {tx(lesson.takeaway)}
        </T>
        {lesson.caution ? <Caution text={tx(lesson.caution)} label={t("useItWell")} /> : null}
      </View>

      <Sheet visible={menu} onClose={() => setMenu(false)} title={title} subtitle={skill ? `${owner} · ${tx(skill.area.name)}` : `${tx(book?.title)} · ${book?.author ?? ""}`}>
        <View>
          {skill ? <MenuRow icon={ChevronsUp} label={t("openSkill")} onPress={openOwner} /> : <MenuRow icon={BookOpen} label={t("openBook")} onPress={openOwner} />}
          <MenuRow icon={Send} label={t("share")} onPress={() => void share()} />
        </View>
      </Sheet>
      <Sheet visible={practice} onClose={() => setPractice(false)} title={tp("sheetTitle")} subtitle={skill ? `${title} · ${tl("practice2")}` : title}>
        {practiceProps ? <PracticeCard {...practiceProps} variant="plain" answered={answer} /> : <View />}
      </Sheet>
    </View>
  );
});

/** The book's title, bold, in the caption's flow. */
function BookTitle({ text, variant = "callout" }: { text: string; variant?: "callout" | "subhead" }) {
  const fam = useFamily();
  return (
    <T variant={variant} style={{ fontFamily: fam(700) }}>
      {text}
    </T>
  );
}

/** A 44pt action in the row under a post. */
function ActionIcon({ icon: Icon, label, onPress, flip }: { icon: typeof Heart; label: string; onPress: () => void; flip?: boolean }) {
  const { c } = useTheme();
  const { rtl } = useLocale();
  return (
    <Press onPress={onPress} accessibilityLabel={label} depth={0.86} style={{ width: HIT, height: HIT, alignItems: "center", justifyContent: "center" }}>
      <Icon size={25} color={c.text} strokeWidth={1.9} style={flip && rtl ? { transform: [{ scaleX: -1 }] } : undefined} />
    </Press>
  );
}

/** The like: an outline heart that fills coral with a quick pop. */
function LikeButton({ liked, onPress, label }: { liked: boolean; onPress: () => void; label: string }) {
  const { c, reduceMotion } = useTheme();
  const s = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  return (
    <Press
      onPress={() => {
        if (!liked) {
          haptic.select();
          if (!reduceMotion) s.value = withSequence(withTiming(1.25, { duration: 110 }), withSpring(1, spring.pop));
        }
        onPress();
      }}
      accessibilityLabel={label}
      accessibilityState={{ selected: liked }}
      depth={0.86}
      style={{ width: HIT, height: HIT, alignItems: "center", justifyContent: "center" }}
    >
      <Animated.View style={style}>
        <Heart size={25} color={liked ? c.signal : c.text} fill={liked ? c.signal : "transparent"} strokeWidth={1.9} />
      </Animated.View>
    </Press>
  );
}

function SaveButton({ saved, onPress, label }: { saved: boolean; onPress: () => void; label: string }) {
  const { c } = useTheme();
  return (
    <Press
      onPress={() => {
        haptic.select();
        onPress();
      }}
      accessibilityLabel={label}
      accessibilityState={{ selected: saved }}
      depth={0.86}
      style={{ width: HIT, height: HIT, alignItems: "center", justifyContent: "center" }}
    >
      <Bookmark size={25} color={c.text} fill={saved ? c.text : "transparent"} strokeWidth={1.9} />
    </Press>
  );
}

/** Where you are in the slides: a dot per slide, the current one ink and a little larger. */
function Dots({ count, index }: { count: number; index: number }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {Array.from({ length: count }, (_, i) => (
        <Dot key={i} on={i === index} color={i === index ? c.text : c.hairlineStrong} />
      ))}
    </View>
  );
}

function Dot({ on, color }: { on: boolean; color: string }) {
  const style = useAnimatedStyle(() => ({ width: withSpring(on ? 7 : 5.5, spring.pop), height: withSpring(on ? 7 : 5.5, spring.pop) }));
  return <Animated.View style={[{ borderRadius: 4, backgroundColor: color }, style]} />;
}

/** "Use it well": the lesson's caution, folded until asked for. */
function Caution({ text, label }: { text: string; label: string }) {
  const { c } = useTheme();
  const [open, setOpen] = React.useState(false);
  const r = useSharedValue(0);
  React.useEffect(() => {
    r.value = withTiming(open ? 1 : 0, { duration: 200 });
  }, [open, r]);
  const chevron = useAnimatedStyle(() => ({ transform: [{ rotate: `${interpolate(r.value, [0, 1], [0, 180])}deg` }] }));
  return (
    <View style={{ borderTopWidth: hairline, borderColor: c.hairlineStrong }}>
      <Press onPress={() => setOpen((o) => !o)} accessibilityLabel={label} accessibilityState={{ expanded: open }} depth={0.99} style={{ flexDirection: "row", alignItems: "center", gap: 10, minHeight: HIT }}>
        <ShieldCheck size={18} color={c.text} strokeWidth={2} />
        <T variant="subhead" style={{ flex: 1, color: c.text }}>
          {label}
        </T>
        <Animated.View style={chevron}>
          <ChevronDown size={18} color={c.tertiary} />
        </Animated.View>
      </Press>
      {open ? (
        <Animated.View entering={FadeIn.duration(180)} style={{ paddingBottom: 8 }}>
          <T variant="subhead" tone="secondary">
            {text}
          </T>
        </Animated.View>
      ) : null}
    </View>
  );
}

function MenuRow({ icon: Icon, label, onPress }: { icon: typeof Heart; label: string; onPress: () => void }) {
  const { c } = useTheme();
  return (
    <Press onPress={onPress} depth={0.98} accessibilityLabel={label} style={{ flexDirection: "row", alignItems: "center", gap: 14, minHeight: 56, borderTopWidth: hairline, borderColor: c.hairline }}>
      <Icon size={20} color={c.text} strokeWidth={2} />
      <T variant="headline">{label}</T>
    </Press>
  );
}

const styles = StyleSheet.create({
  srOnly: { position: "absolute", width: 1, height: 1, overflow: "hidden", opacity: 0 },
});
