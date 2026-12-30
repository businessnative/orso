type RGB = [number, number, number];

function toRgb(hex: string): RGB {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
}

function toHex([r, g, b]: RGB): string {
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
      .join("")
  );
}

/** Két szín keverése: t = 0 -> a, t = 1 -> b */
export function mix(a: string, b: string, t: number): string {
  const A = toRgb(a);
  const B = toRgb(b);
  return toHex([0, 1, 2].map((i) => A[i] + (B[i] - A[i]) * t) as RGB);
}

export function luminance(hex: string): number {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export type Tones = {
  base: string;
  dark: string;
  deep: string;
  light: string;
  stitch: string;
};

/** Egy anyagszínből árnyalatsor a ruharajzokhoz. */
export function tones(hex: string): Tones {
  const lum = luminance(hex);
  const isDark = lum < 0.12;
  // világos anyagnál meleg árnyék, sötétnél mély indigó – így a nyers len nem szürkül be
  const shadow = lum > 0.35 ? "#4d3f2c" : "#0d1220";
  return {
    base: hex,
    dark: mix(hex, shadow, isDark ? 0.28 : 0.17),
    deep: mix(hex, shadow, isDark ? 0.5 : 0.36),
    light: mix(hex, "#fff8ea", isDark ? 0.14 : 0.22),
    stitch: isDark ? mix(hex, "#fff8ea", 0.55) : mix(hex, "#1a1f30", 0.42),
  };
}
