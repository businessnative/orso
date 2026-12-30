"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/format";
import { useCart } from "./CartProvider";
import { CartLines } from "./CartLines";

export function CartDrawer() {
  const { open, setOpen, lines, subtotal, count } = useCart();
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => setOpen(false), [pathname, setOpen]);

  const missing = Math.max(0, site.freeShippingFrom - subtotal);
  const progress = Math.min(1, subtotal / site.freeShippingFrom);

  return (
    <dialog
      ref={ref}
      className="drawer"
      aria-labelledby="kosar-cim"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === ref.current) setOpen(false);
      }}
    >
      <div className="drawer__panel">
        <header className="drawer__head">
          <h2 id="kosar-cim">
            Kosár <span>({count})</span>
          </h2>
          <button type="button" className="drawer__close" onClick={() => setOpen(false)}>
            Bezárás
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer__empty">
            <p className="drawer__empty-title">Még üres – és ez rendben van.</p>
            <p>Csak azt vidd haza, amit sokáig hordanál.</p>
            <Link href="/bolt" className="btn btn--ink" onClick={() => setOpen(false)}>
              Körülnézek a boltban
            </Link>
          </div>
        ) : (
          <>
            <div className="drawer__ship" role="status">
              <p>
                {missing > 0 ? (
                  <>
                    Még <strong>{formatPrice(missing)}</strong> az ingyenes szállításig
                  </>
                ) : (
                  <>Ingyen szállítjuk a rendelésed.</>
                )}
              </p>
              <div className="meter" aria-hidden="true">
                <span style={{ transform: `scaleX(${progress})` }} />
              </div>
            </div>
            <div className="drawer__lines">
              <CartLines compact />
            </div>
            <footer className="drawer__foot">
              <div className="drawer__sum">
                <span>Részösszeg</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              <p className="drawer__note">Az ár tartalmazza az ÁFÁ-t. A szállítás díját a pénztárnál látod.</p>
              <Link href="/penztar" className="btn btn--ink btn--full">
                Tovább a pénztárhoz
              </Link>
              <Link href="/kosar" className="drawer__more">
                Kosár megtekintése
              </Link>
            </footer>
          </>
        )}
      </div>
    </dialog>
  );
}
