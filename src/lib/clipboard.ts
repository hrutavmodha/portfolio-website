export type ClipboardWriteResult = "copied" | "error";

export interface ClipboardLike {
  writeText: (text: string) => Promise<void>;
}

export async function copyTextToClipboard(
  text: string,
  clipboard: ClipboardLike | undefined = typeof navigator !== "undefined"
    ? navigator.clipboard
    : undefined
): Promise<ClipboardWriteResult> {
  if (!clipboard || typeof clipboard.writeText !== "function") {
    return "error";
  }

  try {
    await clipboard.writeText(text);
    return "copied";
  } catch {
    return "error";
  }
}
