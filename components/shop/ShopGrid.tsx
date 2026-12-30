"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { categories, products, type CategoryId } from "@/lib/products";
import { dyeList, type DyeId } from "@/lib/dyes";
import { ProductCard } from "@/components/ProductCard";

type Sort = "ajanlott" | "olcso" | "draga";
type Cat = CategoryId | "mind";

const TABS: { id: Cat; label: string }[] = [{ id: "mind", label: "Minden" }, ...categories];

export function ShopGrid({ initialCategory }: { initialCategory: Cat }) {
  const [cat, setCat] = useState<Cat>(initialCategory);
  const [color, setColor] = useState<DyeId | null>(null);
  const [sort, setSort] = useState<Sort>("ajanlott");
  const tabsRef = useRef<HTMLDivElement>(null);
  const inkRef = useRef<HTMLSpanElement>(null);

  const list = useMemo(() => {
    let out = products.filter((p) => (cat === "mind" || p.category === cat) && (!color || p.colors.includes(color)));
    if (sort === "olcso") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "draga") out = [...out].sort((a, b) => b.price - a.price);
    return out;
  }, [cat, color, sort]);

  // a „tinta" az aktív fülre siklik
  useLayoutEffect(() => {
    const tabs = tabsRef.current;
    const ink = inkRef.current;
    if (!tabs || !ink) return;
    const place = () => {
      const btn = tabs.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
      if (!btn) return;
      ink.style.width = `${btn.offsetWidth}px`;
      ink.style.transform = `translateX(${btn.offsetLeft}px)`;
    };
    place();
    window.addEventListener("resize", place);
    document.fonts?.ready.then(place).catch(() => {});
    return () => window.removeEventListener("resize", place);
  }, [cat]);

  const choose = (id: Cat) => {
    setCat(id);
    const url = new URL(window.location.href);
    if (id === "mind") url.searchParams.delete("kategoria");
    else url.searchParams.set("kategoria", id);
    window.history.replaceState(null, "", url);
  };

  return (
    <>
      <div className="filters">
        <div className="filters__tabs" ref={tabsRef} role="group" aria-label="Kategória">
          <span className="filters__ink" ref={inkRef} aria-hidden="true" />
          {TABS.map((t) => (
            <button key={t.id} type="button" aria-pressed={t.id === cat} onClick={() => choose(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="filters__side">
          <div className="filters__colors" role="group" aria-label="Szűrés színre">
            {dyeList.map((d) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={color === d.id}
                aria-label={d.name}
                title={d.name}
                style={{ background: d.hex }}
                onClick={() => setColor((c) => (c === d.id ? null : d.id))}
              />
            ))}
          </div>
          <label className="filters__sort">
            <span className="sr-only">Rendezés</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
              <option value="ajanlott">Ajánlott sorrend</option>
              <option value="olcso">Ár szerint növekvő</option>
              <option value="draga">Ár szerint csökkenő</option>
            </select>
          </label>
        </div>
      </div>

      <p className="filters__count mono" role="status">
        {list.length} darab{color ? ` · ${dyeList.find((d) => d.id === color)?.name}` : ""}
      </p>

      {list.length > 0 ? (
        <div className="pgrid" key={`${cat}-${color}-${sort}`}>
          {list.map((p, i) => (
            <div key={p.slug} className="pgrid__item" style={{ ["--i" as string]: i }}>
              <ProductCard product={p} index={i} />
            </div>
          ))}
        </div>
      ) : (
        <div className="empty">
          <p className="h3">Ebben a színben most nincs ilyen darab.</p>
          <button type="button" className="link" onClick={() => setColor(null)}>
            Színszűrő törlése
          </button>
        </div>
      )}
    </>
  );
}
