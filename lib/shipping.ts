import { site } from "./site";

export type ShippingId = "foxpost" | "gls" | "muhely";
export type PaymentId = "kartya" | "atutalas" | "utanvet";

export const shippingMethods: { id: ShippingId; label: string; note: string; price: number }[] = [
  { id: "foxpost", label: "Csomagautomata", note: "2–3 munkanap, újrahasznált dobozban", price: 1490 },
  { id: "gls", label: "Házhoz szállítás", note: "1–2 munkanap, biztosított futárral", price: 2490 },
  { id: "muhely", label: "Átvétel a műteremben", note: "Budapest, VIII. – személyes átadás, igazítással", price: 0 },
];

export const paymentMethods: { id: PaymentId; label: string; note: string; fee: number }[] = [
  { id: "kartya", label: "Bankkártya", note: "Biztonságos online fizetés", fee: 0 },
  { id: "atutalas", label: "Előre utalás", note: "A díjbekérőt e-mailben küldjük", fee: 0 },
  { id: "utanvet", label: "Utánvét", note: "Átvételkor, kártyával vagy készpénzzel", fee: 490 },
];

export const GIFT_WRAP_PRICE = 1900;

export function shippingCost(method: ShippingId, subtotal: number): number {
  const m = shippingMethods.find((s) => s.id === method);
  if (!m) return 0;
  if (m.price === 0) return 0;
  return subtotal >= site.freeShippingFrom ? 0 : m.price;
}

export function paymentFee(method: PaymentId): number {
  return paymentMethods.find((p) => p.id === method)?.fee ?? 0;
}
