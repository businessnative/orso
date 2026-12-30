const huf = new Intl.NumberFormat("hu-HU", { maximumFractionDigits: 0 });

/** 38900 -> "38 900 Ft" */
export function formatPrice(value: number): string {
  return `${huf.format(Math.round(value)).replace(/ /g, " ")} Ft`;
}
