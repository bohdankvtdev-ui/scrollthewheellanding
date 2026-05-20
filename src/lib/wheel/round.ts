/** Stable numeric output for SSR + client SVG (avoids sin/cos hydration drift). */
export function roundSvg(n: number, digits = 2): number {
  const m = 10 ** digits;
  return Math.round(n * m) / m;
}

/** Round all floats in an SVG path `d` string to the same precision. */
export function stableSvgPath(d: string | null): string | null {
  if (!d) return null;
  return d.replace(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi, (match) => String(roundSvg(parseFloat(match))));
}
