import { Platform, Share } from "react-native";
import * as Clipboard from "expo-clipboard";

/**
 * Shares a lesson: the system share sheet on phones (and the browser's, where
 * it has one); otherwise the text goes to the clipboard and the caller says so.
 */
export async function shareText(message: string, title: string): Promise<"shared" | "copied" | "failed"> {
  try {
    if (Platform.OS !== "web") {
      await Share.share({ message, title });
      return "shared";
    }
    const nav = typeof navigator !== "undefined" ? (navigator as Navigator & { share?: (d: { title?: string; text?: string }) => Promise<void> }) : null;
    if (nav?.share) {
      try {
        await nav.share({ title, text: message });
        return "shared";
      } catch (e) {
        // The person closed the sheet: nothing to do.
        if (e instanceof Error && e.name === "AbortError") return "shared";
      }
    }
    await Clipboard.setStringAsync(message);
    return "copied";
  } catch {
    return "failed";
  }
}
