"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/format";
import { paymentMethods, shippingMethods } from "@/lib/shipping";
import type { OrderTotals } from "@/lib/order";
import { Spool } from "@/components/Logo";

type Stored = { orderNumber: string; totals: OrderTotals; shipping: string; payment: string; email: string; name: string };

export function ThankYou() {
  const [order, setOrder] = useState<Stored | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem("orso-rendeles");
      if (raw) setOrder(JSON.parse(raw));
    } catch {
      /* nincs mit mutatni */
    }
    setChecked(true);
  }, []);

  const firstName = order?.name?.trim().split(/\s+/).pop();

  return (
    <div className="wrap thanks">
      <Spool className="thanks__spool" />
      <p className="eyebrow eyebrow--plain">{order ? `Rendelésszám: ${order.orderNumber}` : "Rendelés"}</p>
      <h1 className="h1">
        Köszönjük{firstName ? `, ${firstName}` : ""}! <em>Már szabjuk.</em>
      </h1>
      {checked && order ? (
        <>
          <p className="lead">
            A visszaigazolást a(z) {order.email} címre küldenénk – ez most egy bemutató pénztár, így e-mail és fizetés nem történt.
          </p>
          <dl className="facts thanks__facts">
            <div>
              <dt>Szállítás</dt>
              <dd>{shippingMethods.find((s) => s.id === order.shipping)?.label}</dd>
            </div>
            <div>
              <dt>Fizetés</dt>
              <dd>{paymentMethods.find((p) => p.id === order.payment)?.label}</dd>
            </div>
            <div>
              <dt>Végösszeg</dt>
              <dd>{formatPrice(order.totals.total)}</dd>
            </div>
          </dl>
        </>
      ) : (
        checked && <p className="lead">Itt jelenik meg a rendelésed összefoglalója, miután leadtad.</p>
      )}
      <div className="thanks__cta">
        <Link href="/bolt" className="btn btn--ink">
          Vissza a boltba
        </Link>
        <Link href="/korforgas" className="link">
          Így gondozd, hogy sokáig tartson
        </Link>
      </div>
    </div>
  );
}
