/** A title that is itself a quotation loses its outer marks when a sentence puts it in quotation marks. */
export function unquote(title: string): string {
  const m = title.trim().match(/^[“«"](.*)[”»"]$/);
  return m && !/[“”«»"]/.test(m[1]!) ? m[1]! : title;
}
