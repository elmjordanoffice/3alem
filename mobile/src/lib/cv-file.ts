import { getDocumentAsync } from "expo-document-picker";
import { File, UploadType } from "expo-file-system";
import { CV_TYPES, type PickedCv, type RawReply } from "./cv-types";

/** Choose a CV from Files (iOS) or the document picker (Android). Null when the person changes their mind. */
export async function pickCv(): Promise<PickedCv | null> {
  const r = await getDocumentAsync({ type: CV_TYPES, copyToCacheDirectory: true, multiple: false });
  const a = r.assets?.[0];
  return r.canceled || !a ? null : { name: a.name, size: a.size, mimeType: a.mimeType, uri: a.uri };
}

/** Send it to be read. The picker's copy in the app's cache is removed afterwards, whatever happened. */
export async function uploadCv(url: string, cv: PickedCv, signal: AbortSignal): Promise<RawReply> {
  const file = new File(cv.uri!);
  try {
    const r = await file.upload(url, { uploadType: UploadType.MULTIPART, fieldName: "file", mimeType: cv.mimeType, headers: { Accept: "application/json" }, signal });
    return { status: r.status, body: r.body };
  } finally {
    try {
      file.delete();
    } catch {
      /* already gone; the system clears the cache in any case */
    }
  }
}
