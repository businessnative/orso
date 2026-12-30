"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/components/CartProvider";
import { CartLines } from "@/components/CartLines";

export function CartPage() {
  const { lines, subtotal, ready, count } = useCart();
  const missing = Math.max(0, site.freeShippingFrom - subtotal);

  return (
    <div className="wrap cart">
      <header className="page-head page-head--tight">
        <p className="eyebrow">Kosár{ready && count > 0 ? ` · ${count} darab` : ""}</p>
        <h1 className="h1">
          Amit <em>hazaviszel.</em>
        </h1>
      </header>

      {!ready ? (
        <p className="cart__loading" role="status">
          Kosár betöltése…
        </p>
      ) : lines.length === 0 ? (
        <div className="empty">
          <p className="h3">A kosarad még üres – és ez rendben van.</p>
          <p>Csak azt vidd haza, amit sokáig hordanál.</p>
          <Link href="/bolt" className="btn btn--ink">
            Körülnézek a boltban
          </Link>
        </div>
      ) : (
        <div className="cart__grid">
          <div>
            <CartLines />
          </div>
          <aside className="summary" aria-label="Összesítő">
            <h2 className="summary__title">Összesítő</h2>
            <dl>
              <div>
                <dt>Részösszeg</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div>
                <dt>Szállítás</dt>
                <dd>{missing > 0 ? "a pénztárnál" : "ingyenes"}</dd>
              </div>
            </dl>
            {missing > 0 && (
              <p className="summary__hint">
                Még {formatPrice(missing)}, és ingyen szállítjuk. De ne vegyél többet csak emiatt.
              </p>
            )}
            <div className="summary__total">
              <span>Összesen</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <Link href="/penztar" className="btn btn--ink btn--full">
              Tovább a pénztárhoz
            </Link>
            <Link href="/bolt" className="summary__back">
              Vásárlás folytatása
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
