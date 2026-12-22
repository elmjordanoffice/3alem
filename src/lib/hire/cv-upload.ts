/** Read a recruiter's CV file in the browser through /api/hire/cv (D-093). */
export type CvReadError = "too_large" | "unsupported" | "empty" | "unreadable";
export type CvRead = { ok: true; name: string | null; email: string | null; text: string } | { ok: false; error: CvReadError };

export const CV_ACCEPT = ".pdf,.docx,.txt,.md,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain";
const KNOWN: readonly string[] = ["too_large", "unsupported", "empty"];

export async function readCvFile(file: File): Promise<CvRead> {
  const body = new FormData();
  body.append("file", file);
  const r = (await fetch("/api/hire/cv", { method: "POST", body })
    .then((x) => x.json())
    .catch(() => null)) as { ok?: boolean; name?: string | null; email?: string | null; text?: string; error?: string } | null;
  if (r?.ok && r.text) return { ok: true, name: r.name ?? null, email: r.email ?? null, text: r.text };
  return { ok: false, error: KNOWN.includes(r?.error ?? "") ? (r!.error as CvReadError) : "unreadable" };
}

export const countWords = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

/** Which way a CV reads. The "[name]" and "[email]" left where details were removed are not part of its language. */
export function cvDirection(text: string): "rtl" | "ltr" {
  return /^[^\p{L}]*[\u0600-\u06FF]/u.test(text.replace(/\[[^\]\n]*\]/g, "")) ? "rtl" : "ltr";
}
