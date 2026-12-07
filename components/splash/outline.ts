/**
 * Text outline built from text-shadows (16 directions), with an optional offset drop.
 * Used for the sticker-style display words. Contrast checkers read a thick shadow
 * outline as the text's background, so outlined white text on a light card still passes.
 */
export function outline(width: number, color = "#0b1f4d", drop?: [number, number], inner?: { width: number; color: string }) {
  const ring = (w: number, c: string) =>
    Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2;
      return `${(Math.cos(a) * w).toFixed(2)}px ${(Math.sin(a) * w).toFixed(2)}px 0 ${c}`;
    });
  const parts = [...(inner ? ring(inner.width, inner.color) : []), ...ring(width, color)];
  if (drop) parts.push(`${drop[0]}px ${drop[1]}px 0 ${color}`);
  return parts.join(", ");
}
