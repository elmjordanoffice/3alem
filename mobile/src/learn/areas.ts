import { Brain, Compass, Lightbulb, ListChecks, MessageCircle, Scale, Shuffle, Sparkles, Users, type LucideIcon } from "lucide-react-native";
import type { DomainDef, SubSkillDef } from "../../../src/lib/framework/types";
import { bookOf, lessonById, type Book, type Lesson, type Text } from "../../../src/lib/learn";
import { areaOf, isSkillLesson, SKILL_AREAS, subSkillOf, text, trackOf, type SkillTrack } from "../../../src/lib/learn/skills";
import { iconOf, type Hue } from "./tones";

/**
 * How a skill area looks in the app: its own flat hue (white text on it, and
 * its ink on the theme's surfaces, pass contrast in light and dark alike), the
 * motif its covers carry, and a lucide icon.
 */
export interface Look {
  tone: Hue;
  icon: LucideIcon;
}

export const AREA_LOOKS: Record<string, Look> = {
  communication: { tone: "coral", icon: MessageCircle },
  "critical-thinking": { tone: "blue", icon: Brain },
  judgment: { tone: "plum", icon: Scale },
  leadership: { tone: "green", icon: Compass },
  management: { tone: "slate", icon: ListChecks },
  collaboration: { tone: "teal", icon: Users },
  "product-thinking": { tone: "violet", icon: Lightbulb },
  adaptability: { tone: "amber", icon: Shuffle },
};

export const areaLook = (key: string | undefined): Look => (key ? AREA_LOOKS[key] : undefined) ?? { tone: "violet", icon: Sparkles };
export const bookLook = (book: Pick<Book, "tone" | "icon"> | undefined): Look => ({ tone: book?.tone ?? "violet", icon: iconOf(book?.icon) });

/** The framework's skill areas by key. */
export const areaByKey = (key: string): DomainDef | undefined => SKILL_AREAS.find((a) => a.key === key);

/** What a lesson's slides draw on: a tone, and the name at the foot of its bold slides (the book, or the skill area). */
export interface SlideSource {
  tone: Hue;
  title: Text;
}

/** Where a lesson comes from: a skill track (Aalim's own teaching) or a book in the Library. */
export type Origin =
  | { kind: "skill"; id: string; lesson: Lesson; track: SkillTrack; area: DomainDef; sub: SubSkillDef; look: Look; source: SlideSource }
  | { kind: "book"; id: string; lesson: Lesson; book: Book | undefined; look: Look; source: SlideSource | undefined };

export function originOf(id: string): Origin | null {
  if (isSkillLesson(id)) {
    const track = trackOf(id);
    const area = areaOf(id);
    const sub = subSkillOf(id);
    if (!track || !area || !sub) return null;
    const look = areaLook(area.key);
    return { kind: "skill", id, lesson: track.lesson, track, area, sub, look, source: { tone: look.tone, title: text(area.name) } };
  }
  const lesson = lessonById(id);
  if (!lesson) return null;
  const book = bookOf(lesson);
  return { kind: "book", id, lesson, book, look: bookLook(book), source: book };
}
