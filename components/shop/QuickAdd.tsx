"use client";

import { useEffect, useRef, useState } from "react";
import type { DyeId } from "@/lib/dyes";
import { fullName, type Product } from "@/lib/products";
import { useCart } from "@/components/CartProvider";

/** Gyors kosárba tétel a termékkártyáról: plusz gomb → méretek → pipa. */
export function QuickAdd({ product, color }: { product: Product; color: DyeId }) {
  const { add } = useCart();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const put = (size: string) => {
    add({ slug: product.slug, color, size }, 1, { silent: true });
    setOpen(false);
    setDone(true);
    window.setTimeout(() => setDone(false), 1800);
  };

  return (
    <div className="qadd" ref={ref} data-open={open} data-done={done}>
      <div className="qadd__sizes" role="group" aria-label={`${fullName(product)} – méret kiválasztása`} hidden={!open}>
        {product.sizes.map((s, i) => (
          <button key={s} type="button" style={{ ["--i" as string]: i }} onClick={() => put(s)}>
            {s}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="qadd__toggle"
        aria-expanded={open}
        aria-label={done ? `${fullName(product)} a kosárba került` : `${fullName(product)} gyorsan a kosárba`}
        onClick={() => (product.sizes.length === 1 ? put(product.sizes[0]) : setOpen((v) => !v))}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
          {done ? <path d="M2 7.5l3.2 3.2L12 3.6" /> : <path d="M7 1v12M1 7h12" />}
        </svg>
      </button>
    </div>
  );
}
