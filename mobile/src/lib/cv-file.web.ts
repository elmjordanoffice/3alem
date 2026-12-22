import { getDocumentAsync } from "expo-document-picker";
import { CV_TYPES, type PickedCv, type RawReply } from "./cv-types";

/** The browser's own file chooser. */
export async function pickCv(): Promise<PickedCv | null> {
  const r = await getDocumentAsync({ type: [...CV_TYPES, ".pdf", ".docx", ".txt", ".jpg", ".jpeg", ".png"], base64: false });
  const a = r.assets?.[0];
  return r.canceled || !a?.file ? null : { name: a.name, size: a.size, mimeType: a.mimeType, file: a.file };
}

export async function uploadCv(url: string, cv: PickedCv, signal: AbortSignal): Promise<RawReply> {
  const form = new FormData();
  form.append("file", cv.file!, cv.name);
  const r = await fetch(url, { method: "POST", body: form, signal, headers: { Accept: "application/json" } });
  return { status: r.status, body: await r.text() };
}
