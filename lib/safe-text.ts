/**
 * Text that park staff wrote and the server sent: coupons, offers, food and shop items. It is only ever shown as
 * text and never put on a page as HTML, so code hidden in it cannot run.
 */

/** Characters that nobody sees, and that can hide or turn around the words next to them. The two joiners stay: Kannada and emoji need them. */
const unseen = /(?![\u200c\u200d\s])[\p{Cc}\p{Cf}]/gu;

/** A name or another plain field, as it was typed. */
export const plainText = (v: unknown) => (typeof v === "string" ? v.replace(unseen, "").replace(/\s+/g, " ").trim() : "");

const dropped = new Set(["script", "style", "template", "iframe", "object", "svg", "math", "title", "textarea", "select", "audio", "video"]);
const newLine = new Set(["p", "div", "li", "ul", "ol", "br", "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "pre", "table", "tr"]);

/**
 * The words of a description, one entry for each line. Staff write these in the admin's text editor, which saves HTML.
 * It is read inside a <template> that is never put on the page: nothing in there runs or loads, and only its words are used.
 */
export function plainLines(html: unknown): string[] {
  if (typeof html !== "string") return [];
  const lines = [""];
  const read = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) lines[lines.length - 1] += node.nodeValue ?? "";
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const tag = node.nodeName.toLowerCase();
    if (dropped.has(tag)) return;
    const own = newLine.has(tag);
    if (own) lines.push(tag === "li" ? "• " : "");
    node.childNodes.forEach(read);
    if (own) lines.push("");
  };
  const inactive = document.createElement("template");
  inactive.innerHTML = html;
  inactive.content.childNodes.forEach(read);
  return lines.map(plainText).filter((line) => line && line !== "•");
}
