"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { DyeId } from "@/lib/dyes";
import { getProduct } from "@/lib/products";

export type CartLine = { slug: string; color: DyeId; size: string; qty: number };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  ready: boolean;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (line: Omit<CartLine, "qty">, qty?: number, opts?: { silent?: boolean }) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "orso-kosar-v1";
const CartContext = createContext<CartContextValue | null>(null);

export const lineKey = (l: Pick<CartLine, "slug" | "color" | "size">) => `${l.slug}|${l.color}|${l.size}`;

function sanitize(input: unknown): CartLine[] {
  if (!Array.isArray(input)) return [];
  const out: CartLine[] = [];
  for (const raw of input) {
    if (!raw || typeof raw !== "object") continue;
    const { slug, color, size, qty } = raw as Record<string, unknown>;
    const product = typeof slug === "string" ? getProduct(slug) : undefined;
    if (!product) continue;
    if (typeof color !== "string" || !product.colors.includes(color as DyeId)) continue;
    if (typeof size !== "string" || !product.sizes.includes(size)) continue;
    const q = Math.max(1, Math.min(20, Math.floor(Number(qty) || 1)));
    out.push({ slug: product.slug, color: color as DyeId, size, qty: q });
  }
  return out;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(sanitize(JSON.parse(raw)));
    } catch {
      /* privát mód vagy tiltott tárhely: üres kosárral indulunk */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    // csak a betöltés után mentünk – különben az üres kezdőállapot felülírná a mentett kosarat
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* nem kritikus */
    }
  }, [lines, ready]);

  const add = useCallback<CartContextValue["add"]>((line, qty = 1, opts) => {
    setLines((prev) => {
      const key = lineKey(line);
      const existing = prev.find((l) => lineKey(l) === key);
      if (existing) {
        return prev.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(20, l.qty + qty) } : l));
      }
      return [...prev, { ...line, qty }];
    });
    if (!opts?.silent) setOpen(true);
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => lineKey(l) !== key)
        : prev.map((l) => (lineKey(l) === key ? { ...l, qty: Math.min(20, qty) } : l)),
    );
  }, []);

  const remove = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => lineKey(l) !== key));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((sum, l) => sum + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
    return { lines, count, subtotal, ready, open, setOpen, add, setQty, remove, clear };
  }, [lines, ready, open, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart csak CartProvider alatt használható");
  return ctx;
}
