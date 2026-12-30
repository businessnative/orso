"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { dyes } from "@/lib/dyes";
import { formatPrice } from "@/lib/format";
import { productImage } from "@/lib/product-images";
import { fullName, products } from "@/lib/products";
import { useCart } from "@/components/CartProvider";
import { ROOM, WALLS, defaultSize, type Spot } from "./data";

/**
 * Bemutatóterem: a műterem-bolt négy fala, valódi felvételeken.
 * Az ajtóból nézel be, majd falról falra lépsz; a darabokra kattintva közelebb hajolsz,
 * és ott helyben kosárba teheted őket. Egérrel a kép finoman követi a tekinteted, érintésnél oldalra húzható.
 */

const TABS = ["Terem", ...WALLS.map((w) => w.tab)];

export function Showroom() {
  const { add } = useCart();
  const rootRef = useRef<HTMLElement>(null);
  const scrollRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tabsRef = useRef<HTMLDivElement>(null);

  const [view, setView] = useState(0);
  const [selected, setSelected] = useState<Spot | null>(null);
  const [size, setSize] = useState("");
  const [added, setAdded] = useState(false);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));

  const wall = view > 0 ? WALLS[view - 1] : null;

  const goto = useCallback((i: number) => {
    const next = Math.min(TABS.length - 1, Math.max(0, i));
    setSelected(null);
    setView(next);
    setSeen((s) => (s.has(next) ? s : new Set(s).add(next)));
  }, []);

  const select = (spot: Spot | null) => {
    setSelected(spot);
    setAdded(false);
    if (spot) setSize(defaultSize(spot.product));
  };

  // billentyűk: nyilakkal falról falra, Esc bezárja a kártyát
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const root = rootRef.current;
      if (!root || !root.contains(document.activeElement)) return;
      if (e.key === "Escape") setSelected(null);
      else if (e.key === "ArrowRight") goto(view + 1);
      else if (e.key === "ArrowLeft") goto(view - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, goto]);

  // a kép követi a tekintetet: egérrel a fal széle felé fordulsz
  useEffect(() => {
    const root = rootRef.current;
    const scroller = scrollRefs.current[view];
    if (!root || !scroller) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const max = () => scroller.scrollWidth - scroller.clientWidth;
    scroller.scrollLeft = max() / 2;
    if (!fine || reduce) return;

    let raf = 0;
    let target = 0.5;
    let pos = 0.5;
    const step = () => {
      pos += (target - pos) * 0.07;
      scroller.scrollLeft = pos * max();
      raf = Math.abs(target - pos) > 0.0005 ? requestAnimationFrame(step) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = root.getBoundingClientRect();
      target = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      if (!raf) raf = requestAnimationFrame(step);
    };
    root.addEventListener("pointermove", onMove);
    return () => {
      root.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [view]);

  // érintésnél a kiválasztott darab a képernyő közepére gördül
  useEffect(() => {
    if (!selected) return;
    const scroller = scrollRefs.current[view];
    if (!scroller || window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const [x, , w] = selected.box;
    const centre = ((x + w / 2) / 100) * scroller.scrollWidth;
    scroller.scrollTo({ left: centre - scroller.clientWidth / 2, behavior: "smooth" });
  }, [selected, view]);

  // keskeny képernyőn az aktív fül középre gördül
  useEffect(() => {
    const row = tabsRef.current;
    const btn = row?.querySelectorAll<HTMLButtonElement>(".sr__tab")[view];
    if (!row || !btn || row.scrollWidth <= row.clientWidth + 1) return;
    row.scrollTo({ left: btn.offsetLeft - (row.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" });
  }, [view]);

  const scenes = [{ id: "terem", src: ROOM.src, alt: ROOM.alt, spots: [] as Spot[] }, ...WALLS];
  // a közelítés középpontja a kiválasztott darab; keskeny képernyőn a darab teteje kerül a kártya fölé
  const origin = selected
    ? ({ "--ox": `${selected.box[0] + selected.box[2] / 2}%`, "--oy": `${selected.box[1] + selected.box[3] / 2}%`, "--ty": selected.box[1].toFixed(2) } as CSSProperties)
    : undefined;
  const cardSide = selected && selected.box[0] + selected.box[2] / 2 > 52 ? "left" : "right";

  return (
    <section className="sr" ref={rootRef} data-view={view} data-selected={!!selected} aria-label="Bemutatóterem">
      <div className="sr__stage">
        {scenes.map((scene, i) => {
          const active = i === view;
          return (
            <div key={scene.id} className="sr__scene" data-active={active} data-pos={i < view ? "before" : i > view ? "after" : "here"} aria-hidden={!active}>
              <div className="sr__scroll" ref={(el) => void (scrollRefs.current[i] = el)}>
                <div className="sr__pan" data-zoom={active && !!selected} style={active ? origin : undefined}>
                  {(i === 0 || seen.has(i) || seen.has(i - 1)) && (
                    <Image
                      src={scene.src}
                      alt={active ? scene.alt : ""}
                      fill
                      preload={i === 0}
                      sizes="(max-width: 820px) 330vw, (max-width: 1400px) 125vw, 110vw"
                      className="sr__img"
                      draggable={false}
                    />
                  )}
                  {scene.spots.map((spot) => {
                    const on = selected === spot;
                    const [x, y, w, h] = spot.box;
                    return (
                      <button
                        key={`${spot.slug}-${spot.color}`}
                        type="button"
                        className="sr__spot"
                        data-on={on}
                        style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }}
                        tabIndex={active ? 0 : -1}
                        aria-pressed={on}
                        aria-label={`${fullName(spot.product)}, ${dyes[spot.color].name}, ${formatPrice(spot.product.price)}`}
                        onClick={() => select(on ? null : spot)}
                      >
                        <span className="sr__pin" aria-hidden="true" />
                        <span className="sr__tag" aria-hidden="true">
                          <b>{spot.product.name}</b>
                          <i>{formatPrice(spot.product.price)}</i>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* az ajtóból: köszöntő */}
      <div className="sr__intro" data-on={view === 0} aria-hidden={view !== 0}>
        <p className="eyebrow">Bemutatóterem · Budapest</p>
        <h1 className="sr__title">
          Lépj be <em>a műterembe.</em>
        </h1>
        <p className="sr__lead">Négy fal, rajta a kollekció – úgy, ahogy nálunk lóg. Válassz falat, és koppints bármelyik darabra.</p>
        <div className="sr__intro-cta">
          <button type="button" className="btn btn--ink" tabIndex={view === 0 ? 0 : -1} onClick={() => goto(1)}>
            Belépek <span className="arrow" aria-hidden="true">→</span>
          </button>
          <Link href="/bolt" className="link" tabIndex={view === 0 ? 0 : -1}>
            Inkább a bolt
          </Link>
        </div>
      </div>

      {/* a fal neve és a lapozás */}
      <div className="sr__bar" data-on={!!wall}>
        <p className="sr__where" aria-live="polite">
          {wall && (
            <>
              <span className="mono">
                {String(view).padStart(2, "0")} / {String(WALLS.length).padStart(2, "0")}
              </span>
              {wall.label}
            </>
          )}
        </p>
        <p className="sr__hint">
          <span className="sr__hint-mouse">Kattints egy darabra, hogy közelebbről lásd.</span>
          <span className="sr__hint-touch">Húzd oldalra a falat, és koppints egy darabra.</span>
        </p>
      </div>
      <button type="button" className="sr__arrow sr__arrow--prev" aria-label="Előző fal" data-on={!!wall && !selected} tabIndex={wall ? 0 : -1} onClick={() => goto(view - 1)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
      </button>
      <button
        type="button"
        className="sr__arrow sr__arrow--next"
        aria-label="Következő fal"
        data-on={!!wall && view < TABS.length - 1 && !selected}
        tabIndex={wall && view < TABS.length - 1 ? 0 : -1}
        onClick={() => goto(view + 1)}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>

      {/* a kiválasztott darab függőcímkéje */}
      {selected && (
        <aside className="sr__card" data-side={cardSide} aria-label="A kiválasztott darab">
          <div className="sr__card-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={productImage(selected.slug, selected.color)} alt="" width={160} height={200} />
          </div>
          <div className="sr__card-body">
            <p className="sr__card-kind">{selected.product.kind}</p>
            <h2 className="sr__card-name">{selected.product.name}</h2>
            <p className="sr__card-meta">
              <span className="sr__dot" style={{ background: dyes[selected.color].hex }} aria-hidden="true" />
              {dyes[selected.color].name} · {formatPrice(selected.product.price)}
            </p>
            <p className="sr__card-text">{selected.product.short}</p>
            {selected.product.sizes.length > 1 && (
              <div className="sr__sizes" role="radiogroup" aria-label="Méret">
                {selected.product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={s === size}
                    onClick={() => {
                      setSize(s);
                      setAdded(false);
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div className="sr__card-cta">
              <button
                type="button"
                className="btn btn--ink btn--sm"
                onClick={() => {
                  add({ slug: selected.slug, color: selected.color, size }, 1);
                  setAdded(true);
                }}
              >
                {added ? "Kosárban ✓" : "Kosárba"}
              </button>
              <Link href={`/bolt/${selected.slug}`} className="sr__more">
                A darab oldala
              </Link>
            </div>
          </div>
          <button type="button" className="sr__card-close" aria-label="Bezárás" onClick={() => select(null)}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
              <path d="M1 1l10 10M11 1L1 11" />
            </svg>
          </button>
        </aside>
      )}

      <nav className="sr__tabs" aria-label="A terem falai">
        <div className="sr__tabs-row" ref={tabsRef}>
          {TABS.map((t, i) => (
            <button key={t} type="button" className="sr__tab" aria-current={i === view ? "true" : undefined} onClick={() => goto(i)}>
              {t}
            </button>
          ))}
        </div>
      </nav>

      <nav className="sr-only" aria-label="A bemutatóterem darabjai">
        <ul>
          {products.map((p) => (
            <li key={p.slug}>
              <Link href={`/bolt/${p.slug}`}>
                {fullName(p)} – {formatPrice(p.price)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
