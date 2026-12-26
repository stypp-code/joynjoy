// Every visitor form sends its fields to the park's WhatsApp: the message opens ready to send.
import { currentLinks } from "./park-links";

/** wa.me link with a title line and one "Label: value" line per filled field. */
export function whatsappLink(title: string, fields: Record<string, string | number | undefined | null>) {
  const lines = Object.entries(fields)
    .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "")
    .map(([k, v]) => `${k}: ${String(v).trim()}`);
  const text = [`${title} (joynjoyy.com)`, ...lines].join("\n");
  return whatsappText(text);
}

/** wa.me link with a ready-written message. */
export function whatsappText(text: string) {
  return `https://wa.me/${currentLinks().whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Open the WhatsApp message in a new tab (or the WhatsApp app on phones). */
export function sendToWhatsApp(title: string, fields: Record<string, string | number | undefined | null>) {
  window.open(whatsappLink(title, fields), "_blank", "noopener");
}
