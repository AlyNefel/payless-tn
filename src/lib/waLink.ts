/**
 * Pre-filled WhatsApp link (wa.me). Emojis are removed from the text: WhatsApp Desktop and some
 * browsers turn them into "�" when they come through a wa.me link. Messages sent by the API
 * gateway keep their emojis (they never go through a link).
 */
export function stripEmoji(text: string): string {
  return text
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}\u{1F1E6}-\u{1F1FF}]/gu, "")
    .replace(/^[ \t]+/gm, "")
    .replace(/[ \t]{2,}/g, " ");
}

export function waLink(phone: string, text?: string): string {
  const digits = String(phone || "").replace(/\D/g, "");
  return text ? `https://wa.me/${digits}?text=${encodeURIComponent(stripEmoji(text))}` : `https://wa.me/${digits}`;
}
