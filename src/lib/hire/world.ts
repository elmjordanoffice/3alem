import "server-only";
import type { World } from "@/lib/assessment/world-schema";
import { worldSchema } from "@/lib/assessment/world-schema";
import { WORLDS } from "@/lib/itembank";
import { HOME_WORLD } from "@/lib/itembank/settings";
import { worldBuilder } from "@/lib/ai/prompts/world-builder";
import { getProvider, runAgent, type AgentContext } from "@/lib/ai/run";
import { normalize } from "@/lib/ai/offline/text";

/** Pick the curated world that best matches the role's industry or, when no industry is named, the kind of job. */
export function curatedWorld(industryText: string, locale: "en" | "ar", roleFamily?: string | null): { id: string; world: World } {
  const t = normalize(industryText);
  let best = WORLDS.find((w) => w.id === HOME_WORLD[roleFamily ?? ""]) ?? WORLDS[0]!;
  let hits = 0;
  for (const w of WORLDS) {
    const n = w.industryKeywords.filter((k) => t.includes(normalize(k))).length;
    if (n > hits) {
      best = w;
      hits = n;
    }
  }
  return { id: best.id, world: best[locale] };
}

/** The curated world behind a session's story: its own, or the closest one to a generated company. */
export function worldIdOf(source: string, industry: string, roleFamily?: string | null): string {
  const id = source.startsWith("bank:") ? source.slice(5) : "";
  return WORLDS.some((w) => w.id === id) ? id : curatedWorld(industry, "en", roleFamily).id;
}

export async function buildWorld(opts: {
  industry: string;
  industryKeywords: string[];
  roleTitle: string;
  roleSummary: string;
  roleFamily?: string | null;
  roleLanguage: "en" | "ar";
  locale: "en" | "ar";
  ctx: AgentContext;
}): Promise<{ world: World; source: string }> {
  const curated = curatedWorld([opts.industry, ...opts.industryKeywords, opts.roleTitle].join(" "), opts.locale, opts.roleFamily);
  const withRole = (w: World): World => ({ ...w, yourRole: opts.roleLanguage === opts.locale ? opts.roleTitle : w.yourRole });
  if (getProvider()) {
    try {
      const { output } = await runAgent(
        worldBuilder,
        { roleTitle: opts.roleTitle, roleSummary: opts.roleSummary, industry: opts.industry, language: opts.locale },
        opts.ctx,
      );
      return { world: worldSchema.parse(output), source: worldBuilder.version };
    } catch (e) {
      console.warn("[world] generation failed; using curated world", e);
    }
  }
  return { world: withRole(curated.world), source: `bank:${curated.id}` };
}
