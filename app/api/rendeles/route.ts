import { NextResponse } from "next/server";
import { computeTotals, isPayment, isShipping, validateLines } from "@/lib/order";

/**
 * Rendelés fogadása (bemutató).
 *
 * A végösszeget mindig a szerver számolja újra a termékadatokból – a kliens árait nem fogadjuk el.
 * TODO élesítés előtt:
 *  - rendelés mentése adatbázisba,
 *  - fizetési szolgáltató (pl. Barion, SimplePay, Stripe) indítása kártyás fizetésnél,
 *  - visszaigazoló e-mail és számla (pl. Számlázz.hu, Billingo),
 *  - kérésszám-korlátozás (rate limit).
 * Jelenleg semmit nem tárolunk és nem naplózunk a megadott személyes adatokból.
 */

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 20_000) return NextResponse.json({ error: "Túl nagy kérés." }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Hibás kérés." }, { status: 400 });
  }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Hibás kérés." }, { status: 400 });

  const lines = validateLines(body.lines);
  if (!lines) return NextResponse.json({ error: "A kosár tartalma megváltozott. Frissítsd az oldalt, és próbáld újra." }, { status: 422 });
  if (!isShipping(body.shipping) || !isPayment(body.payment)) {
    return NextResponse.json({ error: "Válassz szállítási és fizetési módot." }, { status: 422 });
  }

  const customer = (body.customer && typeof body.customer === "object" ? body.customer : {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const name = str(customer.name, 120);
  const email = str(customer.email, 200);
  const phone = str(customer.phone, 40);
  if (name.length < 3) errors.name = "Add meg a neved.";
  if (!EMAIL.test(email)) errors.email = "Érvényes e-mail-címet adj meg.";
  if (phone.replace(/\D/g, "").length < 7) errors.phone = "Add meg a telefonszámod.";
  if (body.shipping === "gls") {
    if (!/^\d{4}$/.test(str(customer.zip, 10))) errors.zip = "Négy számjegyű irányítószámot adj meg.";
    if (str(customer.city, 80).length < 2) errors.city = "Add meg a települést.";
    if (str(customer.street, 160).length < 3) errors.street = "Add meg az utcát és a házszámot.";
  }
  if (body.shipping === "foxpost" && str(customer.locker, 160).length < 3) errors.locker = "Add meg a választott automatát.";
  if (body.accepted !== true) errors.accepted = "A rendeléshez el kell fogadnod a feltételeket.";
  if (Object.keys(errors).length) return NextResponse.json({ error: "Néhány adat hiányzik.", fields: errors }, { status: 422 });

  const totals = computeTotals({ lines, shipping: body.shipping, payment: body.payment, giftWrap: body.giftWrap === true });

  const now = new Date();
  const stamp = `${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const serial = crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase().padStart(6, "0").slice(-5);

  return NextResponse.json({
    orderNumber: `ORS-${stamp}-${serial}`,
    totals,
    demo: true,
  });
}
