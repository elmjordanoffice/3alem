/** What the reader takes: PDF, Word (.docx), plain text and photos, up to 10 MB (src/lib/cv-file.ts on the server). */
export const CV_TYPES = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "text/plain", "image/jpeg", "image/png"];
export const MAX_CV_BYTES = 10 * 1024 * 1024;

export interface PickedCv {
  name: string;
  size?: number;
  mimeType?: string;
  /** Phones: the picker's copy in the app's cache. */
  uri?: string;
  /** Browser. */
  file?: Blob;
}

export interface RawReply {
  status: number;
  body: string;
}

/** The start screen has wording for these (candidate.landing.cv.errors). */
export type CvError = "too_large" | "unsupported" | "empty" | "unclear" | "unreadable";
