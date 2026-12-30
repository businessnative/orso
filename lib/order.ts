import { dyes, type DyeId } from "./dyes";
import { getProduct } from "./products";
import { GIFT_WRAP_PRICE, paymentFee, paymentMethods, shippingCost, shippingMethods, type PaymentId, type ShippingId } from "./shipping";

export type OrderLine = { slug: string; color: DyeId; size: string; qty: number };

export type OrderInput = {
  lines: OrderLine[];
  shipping: ShippingId;
  payment: PaymentId;
  giftWrap: boolean;
};

export type OrderTotals = {
  subtotal: number;
  shipping: number;
  paymentFee: number;
  giftWrap: number;
  total: number;
};

/** Végösszeg számítása – a kliens és a szerver is ezt használja, de a szerveré az irányadó. */
export function computeTotals(input: OrderInput): OrderTotals {
  const subtotal = input.lines.reduce((sum, l) => sum + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
  const shipping = shippingCost(input.shipping, subtotal);
  const fee = paymentFee(input.payment);
  const giftWrap = input.giftWrap ? GIFT_WRAP_PRICE : 0;
  return { subtotal, shipping, paymentFee: fee, giftWrap, total: subtotal + shipping + fee + giftWrap };
}

/** Kosársorok ellenőrzése a termékadatok alapján. Érvénytelen sor esetén null. */
export function validateLines(raw: unknown): OrderLine[] | null {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 50) return null;
  const out: OrderLine[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const { slug, color, size, qty } = item as Record<string, unknown>;
    const product = typeof slug === "string" ? getProduct(slug) : undefined;
    if (!product) return null;
    if (typeof color !== "string" || !(color in dyes) || !product.colors.includes(color as DyeId)) return null;
    if (typeof size !== "string" || !product.sizes.includes(size)) return null;
    if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > 20) return null;
    out.push({ slug: product.slug, color: color as DyeId, size, qty });
  }
  return out;
}

export const isShipping = (v: unknown): v is ShippingId => shippingMethods.some((s) => s.id === v);
export const isPayment = (v: unknown): v is PaymentId => paymentMethods.some((p) => p.id === v);
