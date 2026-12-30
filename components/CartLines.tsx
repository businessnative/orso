"use client";

import Link from "next/link";
import { dyes } from "@/lib/dyes";
import { fullName, getProduct } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { lineKey, useCart } from "./CartProvider";
import { ProductVisual } from "./ProductVisual";

export function CartLines({ compact = false }: { compact?: boolean }) {
  const { lines, setQty, remove } = useCart();
  return (
    <ul className={`lines${compact ? " lines--compact" : ""}`}>
      {lines.map((line) => {
        const product = getProduct(line.slug);
        if (!product) return null;
        const key = lineKey(line);
        return (
          <li key={key} className="line">
            <Link href={`/bolt/${product.slug}`} className="line__media" tabIndex={-1} aria-hidden="true">
              <ProductVisual product={product} color={line.color} />
            </Link>
            <div className="line__info">
              <Link href={`/bolt/${product.slug}`} className="line__name">
                {fullName(product)}
              </Link>
              <p className="line__meta">
                <span className="dot" style={{ background: dyes[line.color].hex }} aria-hidden="true" />
                {dyes[line.color].name} · {line.size}
              </p>
              <div className="line__row">
                <div className="qty" role="group" aria-label={`${fullName(product)} mennyisége`}>
                  <button type="button" onClick={() => setQty(key, line.qty - 1)} aria-label="Eggyel kevesebb">
                    −
                  </button>
                  <span aria-live="polite">{line.qty}</span>
                  <button type="button" onClick={() => setQty(key, line.qty + 1)} aria-label="Eggyel több">
                    +
                  </button>
                </div>
                <button type="button" className="line__remove" onClick={() => remove(key)}>
                  Törlés
                </button>
              </div>
            </div>
            <p className="line__price">{formatPrice(product.price * line.qty)}</p>
          </li>
        );
      })}
    </ul>
  );
}
