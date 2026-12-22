import { describe, expect, it } from "vitest";
import { clockFor, dayOf, noteFor, withOwnTime } from "@/lib/hire/story";

const cast = [{ name: "Leila Haddad", role: "Head of Operations" }, { name: "Tomás Rivera", role: "Coordinator" }];

describe("the week, alive", () => {
  it("reads the day from the chapter title", () => {
    expect(dayOf("Day 2: The first delays", 1)).toBe(2);
    expect(dayOf("Days 3–4: Competing demands", 2)).toBe(3);
    expect(dayOf("The review", 3)).toBe(4);
  });

  it("moves the clock on through scenes and follow-ups, within the working day", () => {
    const a = clockFor("Day 1: The brief", 0, 1, "MAIN");
    const b = clockFor("Day 1: The brief", 0, 1, "TWIST");
    const c = clockFor("Day 1: The brief", 0, 3, "MAIN");
    expect(a).toEqual({ day: 1, minutes: 9 * 60 + 10 });
    expect(b.minutes).toBeGreaterThan(a.minutes);
    expect(c.minutes).toBeGreaterThan(b.minutes);
    expect(clockFor("Day 1", 0, 20, "TWIST").minutes).toBeLessThanOrEqual(17 * 60 + 40);
  });

  it("follows the time a case states for itself", () => {
    const clock = { day: 4, minutes: 645 };
    expect(withOwnTime(clock, "You lead a team. It is 08:40 on Tuesday. At 08:55 you leave.", "en", "MAIN")).toEqual({ day: 2, minutes: 520 });
    expect(withOwnTime(clock, "It is 13:30. The supplier called.", "en", "PROBE")).toEqual({ day: 4, minutes: 825 });
    expect(withOwnTime(clock, "A data error. It is Monday morning.", "en", "MAIN")).toEqual({ day: 1, minutes: 645 });
    expect(withOwnTime(clock, "تدير فريقًا. الساعة الآن 08:40 من يوم الثلاثاء.", "ar", "MAIN")).toEqual({ day: 3, minutes: 520 });
    expect(withOwnTime(clock, "الساعة الآن 13:30. اتصل المورّد.", "ar", "MAIN")).toEqual({ day: 4, minutes: 810 });
    expect(withOwnTime(clock, "خطأ في البيانات. نحن صباح الاثنين، والمطلوب", "ar", "MAIN")).toEqual({ day: 2, minutes: 645 });
    // A deadline is not the time now.
    expect(withOwnTime(clock, "The warehouse misses the 17:00 cut-off.", "en", "MAIN")).toEqual(clock);
    expect(withOwnTime(clock, "على الفريق تقديم مناقصة قبل الساعة 12:00 يوم الخميس.", "ar", "MAIN")).toEqual(clock);
  });

  it("sends a neutral note from someone the previous scene involved", () => {
    const n = noteFor({ title: "The afternoon queue", scenario: "Leila Haddad wants your recommendation.", next: "The drive belt" }, cast, "en", 600)!;
    expect(n.from.name).toBe("Leila Haddad");
    expect(n.text).toContain("“The afternoon queue”");
    expect(n.text).toContain("“The drive belt”");
    expect(n.minutes).toBeLessThan(600);
    expect(noteFor(null, cast, "en", 600)).toBeNull();
  });

  it("never evaluates, in either language", () => {
    for (let i = 0; i < 40; i++) {
      for (const locale of ["en", "ar"] as const) {
        const n = noteFor({ title: `Scene ${i}`, scenario: "", next: "“Six weeks”" }, cast, locale, 700)!;
        expect(n.text).not.toMatch(/great|good|excellent|well done|wrong|mistake|ممتاز|رائع|جيد|خطأ/i);
        expect(n.text).not.toMatch(/““|««/);
      }
    }
  });
});
