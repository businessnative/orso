"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { dyes } from "@/lib/dyes";
import { fullName, getProduct } from "@/lib/products";
import { computeTotals } from "@/lib/order";
import { GIFT_WRAP_PRICE, paymentMethods, shippingMethods, shippingCost, type PaymentId, type ShippingId } from "@/lib/shipping";
import { formatPrice } from "@/lib/format";
import { lineKey, useCart } from "@/components/CartProvider";
import { ProductVisual } from "@/components/ProductVisual";

type Fields = "name" | "email" | "phone" | "zip" | "city" | "street" | "locker" | "note";
type Errors = Partial<Record<Fields | "accepted", string>>;

const empty: Record<Fields, string> = { name: "", email: "", phone: "", zip: "", city: "", street: "", locker: "", note: "" };

export function Checkout() {
  const router = useRouter();
  const { lines, subtotal, ready, clear } = useCart();
  const [form, setForm] = useState(empty);
  const [shipping, setShipping] = useState<ShippingId>("foxpost");
  const [payment, setPayment] = useState<PaymentId>("kartya");
  const [giftWrap, setGiftWrap] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const totals = computeTotals({ lines, shipping, payment, giftWrap });

  const field = (name: Fields, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="field" data-error={!!errors[name]}>
      <label htmlFor={`f-${name}`}>{label}</label>
      <input
        id={`f-${name}`}
        name={name}
        value={form[name]}
        onChange={(e) => {
          setForm((f) => ({ ...f, [name]: e.target.value }));
          if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
        }}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `e-${name}` : undefined}
        {...props}
      />
      {errors[name] && (
        <p className="field__error" id={`e-${name}`}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setFormError(null);
    try {
      const res = await fetch("/api/rendeles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines, shipping, payment, giftWrap, accepted, customer: form }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors(data.fields ?? {});
        setFormError(data.error ?? "Valami hiba történt. Próbáld újra.");
        setBusy(false);
        const first = data.fields ? Object.keys(data.fields)[0] : null;
        if (first) document.getElementById(`f-${first}`)?.focus();
        return;
      }
      try {
        window.sessionStorage.setItem(
          "orso-rendeles",
          JSON.stringify({ orderNumber: data.orderNumber, totals: data.totals, lines, shipping, payment, email: form.email, name: form.name }),
        );
      } catch {
        /* a köszönőoldal enélkül is megjelenik */
      }
      clear();
      router.push("/penztar/koszonjuk");
    } catch {
      setFormError("Nem sikerült elküldeni a rendelést. Ellenőrizd az internetkapcsolatot, és próbáld újra.");
      setBusy(false);
    }
  };

  if (!ready) {
    return (
      <div className="wrap checkout">
        <p role="status">Pénztár betöltése…</p>
      </div>
    );
  }

  if (lines.length === 0 && !busy) {
    return (
      <div className="wrap checkout">
        <div className="empty">
          <p className="h3">Nincs mit kifizetni – a kosarad üres.</p>
          <Link href="/bolt" className="btn btn--ink">
            Vissza a boltba
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap checkout">
      <header className="page-head page-head--tight">
        <p className="eyebrow">Pénztár</p>
        <h1 className="h1">
          Már csak <em>pár adat.</em>
        </h1>
      </header>

      <p className="notice" role="note">
        <strong>Bemutató pénztár.</strong> A rendelés elküldhető, de fizetés nem történik, és az adataidat nem tároljuk.
      </p>

      <form className="checkout__grid" onSubmit={submit} noValidate>
        <div className="checkout__form">
          <fieldset className="fs">
            <legend>
              <span className="mono">01</span> Kapcsolat
            </legend>
            {field("name", "Teljes név", { autoComplete: "name", required: true })}
            <div className="field-row">
              {field("email", "E-mail-cím", { type: "email", autoComplete: "email", inputMode: "email", required: true })}
              {field("phone", "Telefonszám", { type: "tel", autoComplete: "tel", inputMode: "tel", required: true })}
            </div>
          </fieldset>

          <fieldset className="fs">
            <legend>
              <span className="mono">02</span> Szállítás
            </legend>
            <div className="choices">
              {shippingMethods.map((m) => {
                const cost = shippingCost(m.id, subtotal);
                return (
                  <label key={m.id} className="choice">
                    <input type="radio" name="szallitas" checked={shipping === m.id} onChange={() => setShipping(m.id)} />
                    <span className="choice__mark" aria-hidden="true" />
                    <span className="choice__text">
                      <strong>{m.label}</strong>
                      <span>{m.note}</span>
                    </span>
                    <span className="choice__price">{cost === 0 ? "ingyenes" : formatPrice(cost)}</span>
                  </label>
                );
              })}
            </div>
            {shipping === "gls" && (
              <>
                <div className="field-row field-row--zip">
                  {field("zip", "Irányítószám", { autoComplete: "postal-code", inputMode: "numeric", maxLength: 4, required: true })}
                  {field("city", "Település", { autoComplete: "address-level2", required: true })}
                </div>
                {field("street", "Utca, házszám, emelet", { autoComplete: "street-address", required: true })}
              </>
            )}
            {shipping === "foxpost" && field("locker", "Melyik automatába kéred? (név vagy cím)", { required: true })}
            {shipping === "muhely" && <p className="fs__hint">Írunk, amint átvehető – általában egy-két munkanap. Hozz magaddal táskát!</p>}
          </fieldset>

          <fieldset className="fs">
            <legend>
              <span className="mono">03</span> Fizetés
            </legend>
            <div className="choices">
              {paymentMethods.map((m) => (
                <label key={m.id} className="choice">
                  <input type="radio" name="fizetes" checked={payment === m.id} onChange={() => setPayment(m.id)} />
                  <span className="choice__mark" aria-hidden="true" />
                  <span className="choice__text">
                    <strong>{m.label}</strong>
                    <span>{m.note}</span>
                  </span>
                  <span className="choice__price">{m.fee ? `+ ${formatPrice(m.fee)}` : ""}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="fs">
            <legend>
              <span className="mono">04</span> Apróságok
            </legend>
            <label className="check">
              <input type="checkbox" checked={giftWrap} onChange={(e) => setGiftWrap(e.target.checked)} />
              <span className="check__box" aria-hidden="true" />
              <span>
                Ajándékba lesz – kérem maradék szövetbe csomagolva <em>(+ {formatPrice(GIFT_WRAP_PRICE)})</em>
              </span>
            </label>
            <div className="field">
              <label htmlFor="f-note">Megjegyzés (nem kötelező)</label>
              <textarea id="f-note" rows={3} value={form.note} maxLength={600} onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))} />
            </div>
          </fieldset>
        </div>

        <aside className="summary summary--sticky" aria-label="Rendelés összesítő">
          <h2 className="summary__title">A rendelésed</h2>
          <ul className="summary__lines">
            {lines.map((l) => {
              const p = getProduct(l.slug);
              if (!p) return null;
              return (
                <li key={lineKey(l)}>
                  <span className="summary__thumb">
                    <ProductVisual product={p} color={l.color} />
                    <i>{l.qty}</i>
                  </span>
                  <span className="summary__name">
                    {fullName(p)}
                    <small>
                      {dyes[l.color].name} · {l.size}
                    </small>
                  </span>
                  <span>{formatPrice(p.price * l.qty)}</span>
                </li>
              );
            })}
          </ul>
          <dl>
            <div>
              <dt>Részösszeg</dt>
              <dd>{formatPrice(totals.subtotal)}</dd>
            </div>
            <div>
              <dt>Szállítás</dt>
              <dd>{totals.shipping === 0 ? "ingyenes" : formatPrice(totals.shipping)}</dd>
            </div>
            {totals.paymentFee > 0 && (
              <div>
                <dt>Utánvét díja</dt>
                <dd>{formatPrice(totals.paymentFee)}</dd>
              </div>
            )}
            {totals.giftWrap > 0 && (
              <div>
                <dt>Ajándékcsomagolás</dt>
                <dd>{formatPrice(totals.giftWrap)}</dd>
              </div>
            )}
          </dl>
          <div className="summary__total">
            <span>
              Fizetendő <small>ÁFÁ-val</small>
            </span>
            <strong>{formatPrice(totals.total)}</strong>
          </div>

          <label className="check" data-error={!!errors.accepted}>
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => {
                setAccepted(e.target.checked);
                setErrors((er) => ({ ...er, accepted: undefined }));
              }}
              aria-invalid={!!errors.accepted}
            />
            <span className="check__box" aria-hidden="true" />
            <span>
              Elolvastam és elfogadom az <Link href="/informaciok/aszf">ÁSZF-et</Link> és az{" "}
              <Link href="/informaciok/adatkezeles">adatkezelési tájékoztatót</Link>.
            </span>
          </label>
          {errors.accepted && <p className="field__error">{errors.accepted}</p>}

          {formError && (
            <p className="form-error" role="alert">
              {formError}
            </p>
          )}

          <button type="submit" className="btn btn--ink btn--full" disabled={busy}>
            {busy ? "Küldjük…" : "Megrendelem – fizetési kötelezettséggel"}
          </button>
          <Link href="/kosar" className="summary__back">
            Vissza a kosárhoz
          </Link>
        </aside>
      </form>
    </div>
  );
}
