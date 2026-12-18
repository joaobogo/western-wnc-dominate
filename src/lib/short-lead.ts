/**
 * Site Fix Spec 17 Dec 2026 (HL-05): hero intros are at most 45 words on
 * phones. Keeps whole sentences while they fit; a first sentence that is
 * already too long is cut at the word limit with an ellipsis.
 */
export const shortLead = (text: string, maxWords = 45): string => {
  const words = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;
  if (words(text) <= maxWords) return text;
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text];
  let out = "";
  for (const s of sentences) {
    if (words(out + s) > maxWords) break;
    out += s;
  }
  if (out.trim()) return out.trim();
  return `${text.trim().split(/\s+/).slice(0, maxWords).join(" ")}…`;
};
