"use client";

import Link from "next/link";
import { useState } from "react";
import { dyes, type DyeId } from "@/lib/dyes";
import { patterns } from "@/lib/patterns";
import { fullName, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";
import { useCart } from "@/components/CartProvider";
import { ProductVisual } from "@/components/ProductVisual";
import { PatternDiagram } from "@/components/PatternDiagram";
import { PriceBars } from "@/components/PriceBars";
import { Photo } from "@/components/Photo";
import { Roll } from "@/components/Roll";
import { productImage } from "@/lib/product-images";

type View = "ruha" | "viselve" | "minta" | "anyag";

export function ProductView({ product }: { product: Product }) {
  const { add } = useCart();
  const [color, setColor] = useState<DyeId>(product.colors[0]);
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [view, setView] = useState<View>(product.worn ? "viselve" : "ruha");
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);

  const dye = dyes[color];
  const pattern = patterns[product.type];
  const hours = Math.floor(product.sewingMinutes / 60);
  const minutes = product.sewingMinutes % 60;
  const sewing = hours ? `${hours} óra${minutes ? ` ${minutes} perc` : ""}` : `${minutes} perc`;

  const submit = () => {
    if (!size) {
      setError(true);
      return;
    }
    add({ slug: product.slug, color, size });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product">
      <div className="product__gallery">
        <div
          className="product__stage"
          data-view={view}
          onPointerMove={(e) => {
            // nagyító: fölé érve a fotó a mutató körül közelít rá a szövetre
            if (e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--zx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
            e.currentTarget.style.setProperty("--zy", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
          }}
        >
          <div className="product__pane product__pane--zoom" data-on={view === "ruha"}>
            <ProductVisual product={product} color={color} key={color} className="product__garment" sizes="(min-width: 960px) 58vw, 100vw" priority />
          </div>
          {product.worn && (
            <div className="product__pane product__pane--worn" data-on={view === "viselve"}>
              <Photo src={product.worn} alt={`${fullName(product)} viselve`} ratio="auto" sizes="(min-width: 960px) 58vw, 100vw" />
            </div>
          )}
          <div className="product__pane product__pane--pattern" data-on={view === "minta"}>
            <PatternDiagram type={product.type} color={color} />
            <p className="mono">{pattern.note} · hulladék: 0%</p>
          </div>
          <div className="product__pane product__pane--swatch" data-on={view === "anyag"}>
            <div
              className="product__macro"
              role="img"
              aria-label={`Anyagminta közelről: ${dye.name}`}
              style={{ backgroundColor: dye.hex, backgroundImage: `url(${productImage(product.slug, color)})` }}
            />
            <p className="mono">
              {dye.name} · {dye.plant}
            </p>
          </div>
          {product.badge && <span className="pcard__badge">{product.badge}</span>}
        </div>
        <div className="product__thumbs" role="tablist" aria-label="Nézetek">
          {(
            [
              ...(product.worn ? [["viselve", "Viselve"]] : []),
              ["ruha", "A darab"],
              ["minta", "Terítékrajz"],
              ["anyag", "Anyag"],
            ] as [View, string][]
          ).map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={view === id} onClick={() => setView(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="product__info">
        <nav className="crumbs" aria-label="Morzsamenü">
          <Link href="/bolt">Kollekció</Link>
          <span aria-hidden="true">/</span>
          <span>{fullName(product)}</span>
        </nav>
        <h1 className="product__title">
          {product.name} <span>{product.kind}</span>
        </h1>
        <p className="product__price">
          {formatPrice(product.price)} <span>ÁFÁ-val</span>
        </p>
        <p className="product__short">{product.short}</p>
        <p className="product__spec">
          {product.material}
          {product.weight !== "—" && product.weight !== "változó" ? ` · ${product.weight}` : ""}
        </p>
        <p className="product__edition mono">
          Számozott darab · évente {product.edition} készül · megrendelésre 10–14 nap
        </p>

        <fieldset className="opt">
          <legend>
            Szín <span>{dye.name}</span>
          </legend>
          <div className="opt__colors">
            {product.colors.map((c) => (
              <label key={c} title={dyes[c].name}>
                <input
                  type="radio"
                  name="szin"
                  value={c}
                  checked={c === color}
                  onChange={() => {
                    setColor(c);
                    setView("ruha"); // színt váltva a darabot mutatjuk az új színben
                  }}
                />
                <span style={{ background: dyes[c].hex }} />
                <span className="sr-only">{dyes[c].name}</span>
              </label>
            ))}
          </div>
          <p className="opt__note">
            {dye.plant}
            {dye.latin ? ` (${dye.latin})` : ""} – {dye.story}
          </p>
        </fieldset>

        <fieldset className="opt" aria-describedby={error ? "meret-hiba" : undefined}>
          <legend>
            Méret
            <Link href="/informaciok/merettablazat" className="opt__link">
              Mérettáblázat
            </Link>
          </legend>
          <div className="opt__sizes">
            {product.sizes.map((s) => (
              <label key={s}>
                <input
                  type="radio"
                  name="meret"
                  value={s}
                  checked={s === size}
                  onChange={() => {
                    setSize(s);
                    setError(false);
                  }}
                />
                <span>{s}</span>
              </label>
            ))}
          </div>
          {error && (
            <p className="opt__error" id="meret-hiba" role="alert">
              Válassz méretet, mielőtt a kosárba teszed.
            </p>
          )}
        </fieldset>

        <button type="button" className="btn btn--ink btn--full product__add" onClick={submit}>
          <Roll text={added ? "A kosárban van ✓" : `Kosárba — ${formatPrice(product.price)}`} />
        </button>

        <ul className="product__perks">
          <li>Díjmentes, biztosított szállítás {formatPrice(site.freeShippingFrom)} felett</li>
          <li>30 napig visszaküldheted</li>
          <li>Élethosszig javítjuk</li>
        </ul>

        <div className="acc">
          <details open>
            <summary>A darabról</summary>
            <div>
              <p>{product.description}</p>
              <p>
                <strong>Szabás:</strong> {product.fit}
              </p>
            </div>
          </details>
          <details>
            <summary>Kézműves részletek</summary>
            <div>
              <ul>
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </details>
          <details>
            <summary>Anyag és gondozás</summary>
            <div>
              <p>
                <strong>Anyag:</strong> {product.material}
                {product.weight !== "—" ? ` · ${product.weight}` : ""}
              </p>
              <ul>
                {product.care.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </details>
          <details>
            <summary>Szabásminta és munka</summary>
            <div>
              <dl className="facts">
                <div>
                  <dt>Szövet</dt>
                  <dd>
                    {pattern.w} × {pattern.h} cm
                  </dd>
                </div>
                <div>
                  <dt>Szabásdarabok</dt>
                  <dd>{pattern.pieces.length} db</dd>
                </div>
                <div>
                  <dt>Szabászati hulladék</dt>
                  <dd>0%</dd>
                </div>
                <div>
                  <dt>Munka a műteremben</dt>
                  <dd>{sewing}</dd>
                </div>
              </dl>
              <button type="button" className="link" onClick={() => setView("minta")}>
                Megnézem a terítékrajzot
              </button>
            </div>
          </details>
          <details>
            <summary>Mibe kerül valójában?</summary>
            <div>
              <PriceBars price={product.price} />
            </div>
          </details>
          <details>
            <summary>Szállítás és visszaküldés</summary>
            <div>
              <p>
                Csomagautomatába 2–3, házhoz 1–2 munkanap alatt érkezik, újrahasznált dobozban. A műteremben személyesen is átveheted. 30 napon
                belül indoklás nélkül visszaküldheted.
              </p>
              <Link href="/informaciok/szallitas" className="link">
                Részletek
              </Link>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
