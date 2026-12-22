import * as React from "react";
import { ScrollView, useWindowDimensions, View, type LayoutChangeEvent, type NativeScrollEvent, type NativeSyntheticEvent } from "react-native";
import Svg, { Circle, Defs, G, Line, LinearGradient, Path, Rect, Stop, Text as SvgText } from "react-native-svg";
import { BarChart3, FileText, Mail, MoveHorizontal, Table2 } from "lucide-react-native";
import type { ChartMaterial, EmailMaterial, Material, MemoMaterial, TableMaterial } from "../api/types";
import { useLocale, useT } from "../i18n";
import { fonts, radius, useTheme } from "../theme";
import { hairline } from "../ui/primitives";
import { Paragraphs, T, useTypeSpec } from "../ui/text";
import { Avatar } from "../ui/avatar";
import { CARD_INSET, CARD_MAX_W, CARD_PAD, useCardGeometry } from "./pager-context";

export const MATERIAL_ICONS = { email: Mail, memo: FileText, table: Table2, chart: BarChart3 } as const;

/** The width inside a card's padding. */
function useInnerWidth() {
  const geo = useCardGeometry();
  const { width } = useWindowDimensions();
  return (geo?.width ?? Math.min(width - CARD_INSET * 2, CARD_MAX_W)) - CARD_PAD * 2;
}

/**
 * One material as the content of a paper card, made to look like the real
 * thing: an email like a mail app, a memo on letterhead, a table like a
 * spreadsheet, a chart framed like a report. Memoised: it renders once per
 * scene, never on a page change or a keystroke.
 */
export const MaterialCard = React.memo(function MaterialCard({ material, n, total, company }: { material: Material; n: number; total: number; company: string }) {
  const tm = useT("mobile.deck");
  const counter = total > 1 ? tm("material", { n, total }) : undefined;
  switch (material.kind) {
    case "email":
      return <EmailCard email={material} counter={counter} />;
    case "memo":
      return <MemoCard memo={material} counter={counter} company={company} />;
    case "table":
      return <TableCard table={material} counter={counter} />;
    case "chart":
      return <ChartCard chart={material} counter={counter} />;
  }
});

/** A material card's eyebrow: what it is (icon and kind), and where it falls among the scene's materials. */
function Eyebrow({ kind, counter }: { kind: keyof typeof MATERIAL_ICONS; counter?: string }) {
  const { c } = useTheme();
  const tm = useT("mobile.materials");
  const Icon = MATERIAL_ICONS[kind];
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <Icon size={16} color={c.accentText} strokeWidth={2} />
      <T variant="footnote" tone="secondary" style={{ flexShrink: 1 }}>
        {tm(kind)}
      </T>
      {counter ? (
        <T variant="footnote" tone="tertiary" style={{ marginStart: "auto" }}>
          {counter}
        </T>
      ) : null}
    </View>
  );
}

function EmailCard({ email, counter }: { email: EmailMaterial; counter?: string }) {
  const { c } = useTheme();
  const t = useT("components.documents");
  const { rtl } = useLocale();
  // The Arabic comma between names in Arabic.
  const names = (list: { name: string }[]) => list.map((p) => p.name).join(rtl ? "، " : ", ");
  return (
    <View style={{ gap: 18 }}>
      <Eyebrow kind="email" counter={counter} />
      <T variant="prompt" accessibilityRole="header">
        {email.subject}
      </T>
      <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
        <Avatar name={email.from.name} size={42} />
        <View style={{ flex: 1, gap: 1 }}>
          <View style={{ flexDirection: "row", gap: 8, alignItems: "baseline" }}>
            <T variant="headline" style={{ flex: 1 }}>
              {email.from.name}
            </T>
            <T variant="caption" tone="tertiary">
              {email.sentAt}
            </T>
          </View>
          {email.from.role ? (
            <T variant="footnote" tone="secondary">
              {email.from.role}
            </T>
          ) : null}
        </View>
      </View>
      <View style={{ gap: 4, paddingVertical: 12, borderTopWidth: hairline, borderBottomWidth: hairline, borderColor: c.hairline }}>
        <AddressLine label={t("to")} value={names(email.to)} />
        {email.cc?.length ? <AddressLine label={t("cc")} value={names(email.cc)} /> : null}
      </View>
      <Paragraphs text={email.body} variant="body" gap={16} />
      {email.footnote ? <Quote text={email.footnote} /> : null}
    </View>
  );
}

function AddressLine({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flexDirection: "row", gap: 10 }}>
      <T variant="footnote" tone="tertiary" style={{ minWidth: 30 }}>
        {label}
      </T>
      <T variant="footnote" tone="secondary" style={{ flex: 1 }}>
        {value}
      </T>
    </View>
  );
}

/** A quoted aside (a forwarded line, a signature note): quiet, under a hairline of its own. */
function Quote({ text }: { text: string }) {
  const { c } = useTheme();
  return (
    <View style={{ borderTopWidth: hairline, borderColor: c.hairline, paddingTop: 14 }}>
      <T variant="footnote" tone="secondary">
        {text}
      </T>
    </View>
  );
}

/** A memo on letterhead: whose it is, its title, who and when between hairlines, then the memo. */
function MemoCard({ memo, counter, company }: { memo: MemoMaterial; counter?: string; company: string }) {
  const { c } = useTheme();
  const tm = useT("mobile.materials");
  const { rtl } = useLocale();
  return (
    <View style={{ gap: 18 }}>
      <Eyebrow kind="memo" counter={counter} />
      <View style={{ gap: 4 }}>
        <T variant="subhead" tone="secondary">
          {company}
        </T>
        <T variant="title2" accessibilityRole="header">
          {memo.title}
        </T>
      </View>
      <View style={{ borderTopWidth: hairline, borderColor: c.hairline }}>
        <MemoRow label={tm("from")} value={`${memo.author.name}${memo.author.role ? `${rtl ? "، " : ", "}${memo.author.role}` : ""}`} />
        {memo.date ? <MemoRow label={tm("date")} value={memo.date} /> : null}
      </View>
      <Paragraphs text={memo.body} variant="body" gap={16} />
    </View>
  );
}

function MemoRow({ label, value }: { label: string; value: string }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: "row", gap: 12, paddingVertical: 10, borderBottomWidth: hairline, borderColor: c.hairline }}>
      <T variant="footnote" tone="tertiary" style={{ width: 64 }}>
        {label}
      </T>
      <T variant="subhead" style={{ flex: 1 }}>
        {value}
      </T>
    </View>
  );
}

function TableCard({ table, counter }: { table: TableMaterial; counter?: string }) {
  return (
    <View style={{ gap: 16 }}>
      <Eyebrow kind="table" counter={counter} />
      <T variant="title2" accessibilityRole="header">
        {table.title}
      </T>
      <Sheet table={table} />
      {table.caption ? (
        <T variant="footnote" tone="secondary">
          {table.caption}
        </T>
      ) : null}
    </View>
  );
}

/** A soft fade at one edge of a sideways scroller, into the card's colour. */
function EdgeFade({ side, color }: { side: "left" | "right"; color: string }) {
  const id = `fade${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <View pointerEvents="none" style={{ position: "absolute", top: 0, bottom: 0, width: 28, [side]: 0 }}>
      <Svg width="100%" height="100%">
        <Defs>
          <LinearGradient id={id} x1={side === "right" ? "0" : "1"} y1="0" x2={side === "right" ? "1" : "0"} y2="0">
            <Stop offset="0" stopColor={color} stopOpacity={0} />
            <Stop offset="1" stopColor={color} stopOpacity={0.95} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

/** The space above and below a cell's words. */
const CELL_PAD = 11;

/**
 * A spreadsheet: a header row, a hairline between rows, numbers right-aligned
 * in tabular figures. Every row is as tall as its longest cell, so nothing is
 * cut. The first column stays put while the rest scroll sideways inside the
 * card, with a soft fade at the edge that has more and a one-line hint when it
 * overflows. It reads from the start of the language, so in Arabic the first
 * column is on the right and the rest scroll in from the left. That is laid out
 * by hand (a left-to-right box with its rows reversed), so it is the same on
 * iOS, Android and the web.
 */
function Sheet({ table }: { table: TableMaterial }) {
  const { c } = useTheme();
  const { n, rtl } = useLocale();
  const tm = useT("mobile.materials");
  const spec = useTypeSpec("footnote");
  const inner = useInnerWidth();
  const cell = (v: string | number | null | undefined) => (typeof v === "number" ? n(v) : (v ?? ""));
  const charW = rtl ? 8.4 : 7.6;
  const longest = (key: string, label: string) => Math.max(label.length, ...table.rows.map((r) => String(cell(r[key])).length));
  const [first, ...rest] = table.columns;
  const firstW = first ? Math.round(Math.max(96, Math.min(inner * 0.42, longest(first.key, first.label) * (charW + 0.8) + 28))) : 0;
  // A column is as wide as what's in it; a long heading wraps instead of pushing the figures off the card.
  const heading = (label: string) => (label.length <= 14 ? label.length : Math.max(label.length / 2, ...label.split(/\s+/).map((w) => w.length)));
  const widths = rest.map((col) => Math.round(Math.max(78, Math.min(200, longest(col.key, "") * charW + 28), Math.min(200, heading(col.label) * (charW + 0.6) + 32))));
  // When it nearly fits, columns of words give up the difference and wrap a little sooner, so nothing has to scroll.
  const longestWord = (key: string, label: string) => Math.max(...[label, ...table.rows.map((r) => String(cell(r[key])))].flatMap((s) => s.split(/\s+/)).map((w) => w.length));
  const spare = rest.map((col, i) => (col.numeric ? 0 : Math.max(0, widths[i]! - Math.max(120, longestWord(col.key, col.label) * charW + 28))));
  const over = widths.reduce((a, b) => a + b, 0) - (inner - firstW - 8);
  const give = spare.reduce((a, b) => a + b, 0);
  if (over > 0 && over <= give) widths.forEach((w, i) => (widths[i] = Math.floor(w - (spare[i]! / give) * over)));
  const restW = widths.reduce((a, b) => a + b, 0);
  const textFont = rtl ? fonts.arabic : fonts.sans;
  // The frozen column and the rest are drawn apart, so a row's height comes from its tallest cell: a guess for the first frame, then measured.
  const seen = React.useRef<Record<number, Record<number, number>>>({});
  const [tall, setTall] = React.useState<Record<number, number>>({});
  const measured = (ri: number, ci: number) => (e: LayoutChangeEvent) => {
    const row = (seen.current[ri] ??= {});
    row[ci] = Math.ceil(e.nativeEvent.layout.height);
    const most = Math.max(...Object.values(row)) + CELL_PAD * 2;
    setTall((p) => (p[ri] === most ? p : { ...p, [ri]: most }));
  };
  const lines = (text: string, w: number) => {
    const room = Math.max(4, Math.floor((w - 24) / charW));
    let n = 1;
    let used = 0;
    for (const word of text.split(/\s+/)) {
      if (used && used + 1 + word.length > room) {
        n++;
        used = 0;
      }
      used += (used ? 1 : 0) + word.length;
      if (used > room) {
        n += Math.ceil(used / room) - 1;
        used %= room;
      }
    }
    return n;
  };
  const heightOf = (texts: string[]) => Math.max(1, ...texts.map((x, i) => lines(x, i ? widths[i - 1]! : firstW))) * spec.line + CELL_PAD * 2;
  const heads = table.columns.map((col) => col.label);
  const headH = tall[-1] ?? heightOf(heads);
  const rowHs = table.rows.map((r, ri) => tall[ri] ?? heightOf(table.columns.map((col) => String(cell(r[col.key])))));

  const [overflow, setOverflow] = React.useState(false);
  const [edges, setEdges] = React.useState({ left: !rtl, right: rtl });
  const scroller = React.useRef<React.ComponentRef<typeof ScrollView>>(null);
  const viewW = React.useRef(0);
  const contentW = React.useRef(0);
  const measure = () => setOverflow(contentW.current > viewW.current + 1);
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
    const left = contentOffset.x <= 2;
    const right = contentOffset.x + layoutMeasurement.width >= contentSize.width - 2;
    setEdges((p) => (p.left === left && p.right === right ? p : { left, right }));
  };

  // A plain function, not a component: the cells are never remounted when the fades toggle.
  const renderCell = ({ w, h, at, children, head, numeric, label, last, grow }: { w: number; h: number; at: [row: number, col: number]; children: React.ReactNode; head?: boolean; numeric?: boolean; label?: boolean; last?: boolean; grow?: boolean }) => (
    <View style={{ width: w, flexGrow: grow ? 1 : 0, height: h, paddingHorizontal: 12, justifyContent: "center", backgroundColor: head ? c.surfaceSubtle : c.surface, borderBottomWidth: last ? 0 : hairline, borderColor: c.hairline }}>
      <T
        latin={false}
        variant="footnote"
        onLayout={measured(at[0], at[1])}
        style={{ color: head ? c.secondary : c.text, fontFamily: head || label ? textFont[600] : textFont[400], textAlign: numeric || rtl ? "right" : "left", writingDirection: "auto", fontVariant: numeric ? ["tabular-nums"] : undefined }}
      >
        {children}
      </T>
    </View>
  );
  const cellAt = (key: React.Key, p: Parameters<typeof renderCell>[0]) => <React.Fragment key={key}>{renderCell(p)}</React.Fragment>;
  const lastRow = table.rows.length - 1;
  const side = rtl ? "row-reverse" : "row";
  const edge = rest.length ? hairline : 0;

  if (!first) return null;
  return (
    <View style={{ gap: 10 }}>
      <View accessibilityLabel={table.title} style={{ direction: "ltr", flexDirection: side, borderRadius: radius.tile, borderWidth: hairline, borderColor: c.hairline, overflow: "hidden", backgroundColor: c.surface }}>
        <View style={{ width: firstW, [rtl ? "borderLeftWidth" : "borderRightWidth"]: edge, borderColor: c.hairline, zIndex: 1 }}>
          {cellAt("head", { w: firstW - edge, h: headH, at: [-1, 0], head: true, numeric: first.numeric, children: first.label })}
          {table.rows.map((r, ri) => cellAt(ri, { w: firstW - edge, h: rowHs[ri]!, at: [ri, 0], label: true, numeric: first.numeric, last: ri === lastRow, children: cell(r[first.key]) }))}
        </View>
        {rest.length ? (
          <View style={{ flex: 1 }}>
            <ScrollView
              ref={scroller}
              horizontal
              nestedScrollEnabled
              bounces={false}
              showsHorizontalScrollIndicator={false}
              scrollEventThrottle={32}
              onScroll={onScroll}
              onLayout={(e) => {
                viewW.current = e.nativeEvent.layout.width;
                measure();
              }}
              onContentSizeChange={(w) => {
                contentW.current = w;
                measure();
                // Start where the reading starts: the end of the scroller, in Arabic.
                if (rtl) scroller.current?.scrollToEnd({ animated: false });
              }}
              contentContainerStyle={{ flexGrow: 1 }}
            >
              <View style={{ minWidth: restW, flexGrow: 1 }}>
                <View style={{ flexDirection: side }}>
                  {rest.map((col, i) => cellAt(col.key, { w: widths[i]!, h: headH, at: [-1, i + 1], head: true, numeric: col.numeric, grow: i === rest.length - 1, children: col.label }))}
                </View>
                {table.rows.map((r, ri) => (
                  <View key={ri} style={{ flexDirection: side }}>
                    {rest.map((col, i) => cellAt(col.key, { w: widths[i]!, h: rowHs[ri]!, at: [ri, i + 1], numeric: col.numeric, last: ri === lastRow, grow: i === rest.length - 1, children: cell(r[col.key]) }))}
                  </View>
                ))}
              </View>
            </ScrollView>
            {overflow && !edges.left ? <EdgeFade side="left" color={c.surface} /> : null}
            {overflow && !edges.right ? <EdgeFade side="right" color={c.surface} /> : null}
          </View>
        ) : null}
      </View>
      {overflow ? (
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <MoveHorizontal size={14} color={c.tertiary} strokeWidth={2} />
          <T variant="caption" tone="tertiary" style={{ flexShrink: 1 }}>
            {tm("scrollTable")}
          </T>
        </View>
      ) : null}
    </View>
  );
}

/** Round steps for an axis: at most five lines, on 1, 2, 2.5 or 5. */
function axisSteps(max: number): number[] {
  if (max <= 0) return [0, 1];
  const rough = max / 4;
  const p = Math.pow(10, Math.floor(Math.log10(rough)));
  const step = [1, 2, 2.5, 5, 10].map((k) => k * p).find((x) => x >= rough * 0.999)!;
  const out = [0];
  while (out[out.length - 1]! < max * 0.999) out.push(Number((out.length * step).toPrecision(10)));
  return out;
}

const AXIS = 11;
/** About how wide axis type runs, per character. */
const AXIS_CHAR = 6.2;

function ChartCard({ chart, counter }: { chart: ChartMaterial; counter?: string }) {
  const { c } = useTheme();
  return (
    <View style={{ gap: 16 }}>
      <Eyebrow kind="chart" counter={counter} />
      <T variant="title2" accessibilityRole="header">
        {chart.title}
      </T>
      {chart.series.length > 1 ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 14 }}>
          {chart.series.map((s, i) => (
            <View key={s.key} style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: c.chart[i] }} />
              <T variant="footnote" tone="secondary">
                {s.label}
              </T>
            </View>
          ))}
        </View>
      ) : null}
      <Chart chart={chart} />
      {chart.caption ? (
        <T variant="footnote" tone="secondary">
          {chart.caption}
        </T>
      ) : null}
    </View>
  );
}

/**
 * Plain bars or lines on a few solid hairlines. Names that don't fit under
 * their bars turn the chart on its side (a named row per bar), so none is ever
 * cut. The unit sits over the axis it belongs to.
 */
function Chart({ chart }: { chart: ChartMaterial }) {
  const { rtl } = useLocale();
  const W = useInnerWidth();
  const raw = chart.data.map((d) => String(d[chart.xKey] ?? ""));
  // A shared leading word ("Week 1", "Week 2"…) is said once, under the axis.
  const words = raw.map((l) => l.split(/\s+/));
  const band = (W - 44) / Math.max(1, raw.length);
  const fits = (l: string) => l.length * AXIS_CHAR <= band - 4;
  let shared = 0;
  while (raw.length > 1 && words.every((w) => w.length > shared + 1 && w[shared] === words[0]![shared])) shared++;
  const crowded = !raw.every(fits);
  const axisTitle = crowded && shared ? words[0]!.slice(0, shared).join(" ") : "";
  const labels = axisTitle ? words.map((w) => w.slice(shared).join(" ")) : raw;
  const summary = chart.series.map((s) => `${s.label}: ${chart.data.map((d) => `${d[chart.xKey]} ${d[s.key] ?? ""}`).join(rtl ? "، " : ", ")}`).join(". ");
  const a11y = `${chart.title}. ${summary}${chart.unit ? ` ${chart.unit}` : ""}`;
  const sideways = chart.chartType === "bar" && !labels.every(fits);
  return (
    <View style={{ gap: 8 }} accessible accessibilityRole="image" accessibilityLabel={a11y}>
      {chart.unit ? (
        <T variant="footnote" tone="tertiary">
          {chart.unit}
        </T>
      ) : null}
      {sideways ? <SideBars chart={chart} labels={raw} /> : <Upright chart={chart} labels={labels} width={W} />}
      {axisTitle && !sideways ? (
        <T variant="footnote" tone="tertiary" align="center">
          {axisTitle}
        </T>
      ) : null}
    </View>
  );
}

/** One named row per category: the name in full, then its bar with the figure at its end. */
function SideBars({ chart, labels }: { chart: ChartMaterial; labels: string[] }) {
  const { c } = useTheme();
  const { n } = useLocale();
  const values = chart.data.flatMap((d) => chart.series.map((s) => Number(d[s.key] ?? 0)));
  const max = Math.max(1e-9, ...values);
  return (
    <View style={{ gap: 14 }}>
      {chart.data.map((d, di) => (
        <View key={di} style={{ gap: 6 }}>
          <T variant="footnote" tone="text">
            {labels[di]}
          </T>
          <View style={{ gap: 3 }}>
            {chart.series.map((s, si) => {
              const v = Number(d[s.key] ?? 0);
              return (
                <View key={s.key} style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  <View style={{ flex: 1 }}>
                    <View style={{ width: `${Math.max(0, (v / max) * 100)}%`, height: 10, borderStartStartRadius: 0, borderStartEndRadius: 3, borderEndEndRadius: 3, borderEndStartRadius: 0, backgroundColor: c.chart[si] }} />
                  </View>
                  <T variant="footnote" tone="secondary" latin align="end" style={{ minWidth: 44, fontVariant: ["tabular-nums"] }}>
                    {n(v)}
                  </T>
                </View>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

/** Upright bars, or lines, drawn with react-native-svg; time runs right to left in Arabic, as on the web. */
function Upright({ chart, labels: inOrder, width: W }: { chart: ChartMaterial; labels: string[]; width: number }) {
  const { c } = useTheme();
  const { n, rtl } = useLocale();
  const data = rtl ? [...chart.data].reverse() : chart.data;
  const labels = rtl ? [...inOrder].reverse() : inOrder;
  const bars = chart.chartType === "bar";
  const ticks = axisSteps(Math.max(0, ...data.flatMap((d) => chart.series.map((s) => Number(d[s.key] ?? 0)))));
  const max = ticks[ticks.length - 1]!;
  const compact = (v: number) => (Math.abs(v) < 10000 ? n(v, { maximumFractionDigits: 1 }) : n(v, { notation: "compact", maximumFractionDigits: 1 }));
  const H = 224;
  const axisW = Math.max(...ticks.map((v) => compact(v).length)) * 6.6 + 10;
  const padL = rtl ? 0 : axisW;
  const padR = rtl ? axisW : 0;
  const padT = 18;
  const padB = 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const band = plotW / Math.max(1, data.length);
  const base = padT + plotH;
  const yOf = (v: number) => base - (v / max) * plotH;
  const xOf = (di: number) => padL + di * band + band / 2;
  // As many names under the axis as fit without touching; the first is always there.
  const widest = Math.max(...labels.map((l) => l.length)) * AXIS_CHAR + 8;
  const every = Math.max(1, Math.ceil(widest / band));
  const named = (di: number) => (rtl ? data.length - 1 - di : di) % every === 0;
  const label = { fontSize: AXIS, fontFamily: rtl ? fonts.arabic[400] : fonts.sans[500] };
  // Figures on the marks themselves: every bar of a short single series; on lines, only where they end.
  const onBars = bars && chart.series.length === 1 && data.length <= 8 && data.every((d) => compact(Number(d[chart.series[0]!.key] ?? 0)).length * 6.6 <= band - 4);
  return (
    // Laid out by hand for both languages, so the browser's text direction must not flip the labels' anchors.
    <View style={{ direction: "ltr", width: W, height: H }}>
      <Svg width={W} height={H}>
        {ticks.map((v, k) => (
          <G key={v}>
            <Line x1={padL} x2={W - padR} y1={yOf(v)} y2={yOf(v)} stroke={k ? c.chartGrid : c.hairlineStrong} strokeWidth={1} />
            <SvgText x={rtl ? W : 0} y={yOf(v) + 4} fontSize={AXIS} fill={c.tertiary} textAnchor={rtl ? "end" : "start"} fontFamily={fonts.sans[500]}>
              {compact(v)}
            </SvgText>
          </G>
        ))}
        {bars
          ? data.map((d, di) => {
              const groupW = Math.min(band * 0.62, 26 * chart.series.length);
              const barW = groupW / chart.series.length;
              const series = rtl ? chart.series.map((s, si) => ({ s, si })).reverse() : chart.series.map((s, si) => ({ s, si }));
              return series.map(({ s, si }, k) => {
                const v = Number(d[s.key] ?? 0);
                const y = yOf(v);
                const h = Math.max(0, base - y);
                const w = barW - (chart.series.length > 1 ? 2 : 0);
                const x = xOf(di) - groupW / 2 + k * barW + (barW - w) / 2;
                const r = Math.min(3, w / 2, h);
                return (
                  <G key={`${di}-${s.key}`}>
                    {/* Square on the baseline, a small corner at the top. */}
                    <Path d={`M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h} Z`} fill={c.chart[si]} />
                    {onBars ? (
                      <SvgText x={x + w / 2} y={y - 6} fontSize={AXIS} fill={c.secondary} textAnchor="middle" fontFamily={fonts.sans[600]}>
                        {compact(v)}
                      </SvgText>
                    ) : null}
                  </G>
                );
              });
            })
          : chart.series.map((s, si) => {
              const pts = data.map((d, di) => ({ x: xOf(di), y: yOf(Number(d[s.key] ?? 0)), v: Number(d[s.key] ?? 0) }));
              const end = rtl ? 0 : pts.length - 1;
              return (
                <G key={s.key}>
                  <Path d={pts.map((q, i) => `${i ? "L" : "M"}${q.x},${q.y}`).join(" ")} stroke={c.chart[si]} strokeWidth={2} fill="none" strokeLinejoin="round" strokeLinecap="round" />
                  {pts.map((q, i) => (
                    <Circle key={i} cx={q.x} cy={q.y} r={i === end ? 4 : 3} fill={c.chart[si]} stroke={c.surface} strokeWidth={1.5} />
                  ))}
                  {pts[end] && chart.series.length === 1 ? (
                    <SvgText x={pts[end]!.x} y={pts[end]!.y - 10} fontSize={AXIS} fill={c.text} textAnchor="middle" fontFamily={fonts.sans[600]}>
                      {compact(pts[end]!.v)}
                    </SvgText>
                  ) : null}
                </G>
              );
            })}
        {labels.map((l, di) =>
          named(di) ? (
            <SvgText key={di} x={xOf(di)} y={H - 7} fill={c.secondary} textAnchor="middle" {...label}>
              {l}
            </SvgText>
          ) : null,
        )}
      </Svg>
    </View>
  );
}
