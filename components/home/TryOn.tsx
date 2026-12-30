"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { dyes, type DyeId } from "@/lib/dyes";
import { fullName, getProduct, type Product } from "@/lib/products";
import { productImage } from "@/lib/product-images";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/components/CartProvider";
import { Roll } from "@/components/Roll";

/**
 * „Festőkád" – térbeli színpróba.
 * A darabok matt üvegkártyákon, ívben veszik körül a középső ruhát: húzható, pöccinthető,
 * nyilazható. Amikor az ív megáll egy darabon – vagy új növényi színt választasz –,
 * egy fénycsík fut végig a ruhán, és mögötte már az új darab, az új szín látszik.
 */

const SLUGS = ["tihany-kabat", "orseg-ing", "balaton-ruha", "zemplen-nadrag", "bakony-melleny"];
const ITEMS = SLUGS.map((s) => getProduct(s)!) as Product[];
const N = ITEMS.length;
const CARDS = N * 2; // két kör, hogy az ív varrat nélkül érjen körbe
const SCAN_MS = 950;
const EASE = "cubic-bezier(.65,0,.35,1)";

const WORD: Record<DyeId, string> = {
  nyers: "len",
  csulleng: "csülleng",
  buzer: "buzér",
  diohej: "dió",
  rezeda: "rezeda",
  csalan: "csalán",
  gubacs: "gubacs",
};

const mod = (a: number, m: number) => ((a % m) + m) % m;
const XS_DESKTOP = [0, 0.215, 0.345, 0.432, 0.49, 0.52];
const XS_PHONE = [0, 0.36, 0.5, 0.56, 0.6, 0.62];

type Shown = { slug: string; color: DyeId };
const defaultSize = (p: Product) => p.sizes[p.sizes.length >= 5 ? 2 : 0];

export function TryOn() {
  const { add } = useCart();
  const [active, setActive] = useState(0);
  const [colors, setColors] = useState<Record<string, DyeId>>(() => Object.fromEntries(ITEMS.map((p) => [p.slug, p.colors[0]])));
  const [sizes, setSizes] = useState<Record<string, string>>(() => Object.fromEntries(ITEMS.map((p) => [p.slug, defaultSize(p)])));
  const [shown, setShown] = useState<Shown | null>(null);
  const [pending, setPending] = useState<Shown | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const ghostRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);

  const sim = useRef({ pos: 0, target: 0, dragging: false, intro: 0, sx: 0, sy: 0, px: 0, py: 0, visible: false, raf: 0, W: 0, H: 0, phone: false, reduce: false });
  const activeRef = useRef(0);

  const product = ITEMS[active];
  const color = colors[product.slug];
  const size = sizes[product.slug];
  const dye = dyes[color];

  const go = useCallback((delta: number) => {
    sim.current.target = Math.round(sim.current.target) + delta;
    kickRef.current();
  }, []);

  // ---- az ív: minden képkockában újraszámoljuk a kártyák helyét ----
  const kickRef = useRef<() => void>(() => {});
  useEffect(() => {
    const stage = stageRef.current;
    const section = sectionRef.current;
    if (!stage || !section) return;
    const s = sim.current;
    s.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (s.reduce) s.intro = 1;
    const seeds = Array.from({ length: CARDS }, (_, i) => i * 1.7);

    const measure = () => {
      const r = stage.getBoundingClientRect();
      s.W = r.width;
      s.H = r.height;
      s.phone = r.width < 768;
      const cw = s.phone ? Math.min(r.width * 0.3, 170) : Math.min(window.innerWidth * 0.148, window.innerHeight * 0.33, 250);
      stage.style.setProperty("--cw", `${cw.toFixed(1)}px`);
    };
    measure();
    const ro = new ResizeObserver(() => {
      measure();
      kick();
    });
    ro.observe(stage);

    const xAt = (a: number) => {
      const xs = s.phone ? XS_PHONE : XS_DESKTOP;
      const i = Math.min(xs.length - 2, Math.floor(a));
      return (xs[i] + (xs[i + 1] - xs[i]) * Math.min(1, a - i)) * s.W;
    };

    let last = 0;
    const frame = (t: number) => {
      s.raf = 0;
      const dt = Math.min(0.05, last ? (t - last) / 1000 : 1 / 60);
      last = t;
      const k = dt * 60;
      if (!s.dragging) s.pos += (s.target - s.pos) * (s.reduce ? 1 : 1 - Math.pow(1 - 0.11, k));
      if (s.intro < 1) s.intro = Math.min(1, s.intro + 0.012 * k);
      const ie = 1 - Math.pow(1 - s.intro, 3);
      s.sx += (s.px - s.sx) * 0.06 * k;
      s.sy += (s.py - s.sy) * 0.06 * k;

      for (let i = 0; i < CARDS; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const u = mod(i - s.pos + CARDS / 2, CARDS) - CARDS / 2;
        const a = Math.abs(u);
        const sg = Math.sign(u) || 1;
        let sc: number;
        let z: number;
        let op: number;
        let ry: number;
        let blur = 0;
        if (a < 1) {
          sc = 0.55 + 0.45 * a;
          z = -260 * (1 - a);
          op = a;
          ry = -sg * 16 * a;
        } else {
          sc = 1 / (1 + 0.3 * Math.pow(a - 1, 1.15));
          z = -110 * (a - 1);
          op = 1;
          ry = -sg * (16 + 9 * Math.min(2, a - 1));
          blur = Math.max(0, a - 1.6) * 2.4;
        }
        if (a > 3.4) op = Math.max(0, 1 - (a - 3.4) / 0.8);
        op *= ie;
        const bob = s.reduce ? 0 : Math.sin((t / 1000) * 1.1 + seeds[i]) * s.H * 0.006 * Math.min(1, a);
        const x = sg * xAt(a) * ie;
        const y = bob - (1 - sc) * s.H * 0.04;
        ry += s.sx * 10;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) perspective(1300px) translateZ(${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateX(${(-s.sy * 6).toFixed(2)}deg) scale(${(sc * (0.6 + 0.4 * ie)).toFixed(4)})`;
        el.style.opacity = op.toFixed(3);
        el.style.zIndex = a < 1 ? "1" : String(Math.round(100 - 10 * a));
        el.style.visibility = op < 0.01 ? "hidden" : "visible";
        el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(1)}px)` : "";
        el.tabIndex = a >= 0.5 && a < 2.5 ? 0 : -1;
      }
      if (ghostRef.current) ghostRef.current.style.transform = `translate(${(-s.sx * 40).toFixed(1)}px, ${(-s.sy * 16).toFixed(1)}px)`;

      // megállt az ív: jöhet a felpróbálás
      if (!s.dragging && Math.abs(s.target - s.pos) < 0.02) {
        const idx = mod(Math.round(s.target), N);
        if (idx !== activeRef.current) {
          activeRef.current = idx;
          setActive(idx);
        }
      }
      if (s.visible) s.raf = requestAnimationFrame(frame);
      else last = 0;
    };
    const kick = () => {
      if (!s.raf && s.visible) s.raf = requestAnimationFrame(frame);
    };
    kickRef.current = kick;

    const io = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting;
      kick();
    });
    io.observe(section);

    // ---- bevitel ----
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let pid = -1;
    let x0 = 0;
    let p0 = 0;
    let lastX = 0;
    let lastT = 0;
    let v = 0;
    let moved = 0;
    let cx = 0;
    let cy = 0;
    let tx = 0;
    let ty = 0;
    let curRaf = 0;
    const unit = () => (s.phone ? XS_PHONE[1] : XS_DESKTOP[1]) * s.W;

    const moveCursor = () => {
      curRaf = 0;
      cx += (tx - cx) * 0.22;
      cy += (ty - cy) * 0.22;
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.3) curRaf = requestAnimationFrame(moveCursor);
    };
    const setCursor = (mode: string) => cursorRef.current?.setAttribute("data-mode", mode);

    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      pid = e.pointerId;
      x0 = lastX = e.clientX;
      p0 = s.pos;
      lastT = e.timeStamp;
      v = 0;
      moved = 0;
    };
    const move = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      s.px = (e.clientX - r.left) / r.width - 0.5;
      s.py = (e.clientY - r.top) / r.height - 0.5;
      if (fine) {
        tx = e.clientX - r.left;
        ty = e.clientY - r.top;
        if (!curRaf) curRaf = requestAnimationFrame(moveCursor);
        const target = e.target as HTMLElement;
        setCursor(s.dragging ? "drag" : target.closest(".tryon__card") ? "try" : target.closest("button, a") ? "btn" : "drag");
      }
      if (e.pointerId !== pid) return;
      const dx = e.clientX - x0;
      moved = Math.max(moved, Math.abs(dx));
      if (!s.dragging && moved > 6) {
        s.dragging = true;
        stage.setPointerCapture(pid);
        stage.classList.add("is-dragging");
      }
      if (!s.dragging) return;
      const dt = Math.max(1, e.timeStamp - lastT);
      v = 0.7 * v + 0.3 * ((e.clientX - lastX) / dt);
      lastX = e.clientX;
      lastT = e.timeStamp;
      s.pos = p0 - dx / unit();
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== pid) return;
      pid = -1;
      if (s.dragging) {
        s.dragging = false;
        stage.classList.remove("is-dragging");
        const flick = Math.max(-1, Math.min(1, (v * 180) / unit()));
        s.target = Math.round(s.pos - flick * 3.2);
        return;
      }
      const card = (e.target as HTMLElement).closest<HTMLElement>(".tryon__card");
      if (card && moved <= 6) {
        const i = Number(card.dataset.i);
        const u = mod(i - Math.round(s.target) + CARDS / 2, CARDS) - CARDS / 2;
        s.target = Math.round(s.target) + u;
      }
    };
    let wheelAcc = 0;
    let wheelT = 0;
    const wheel = (e: WheelEvent) => {
      // csak a vízszintes görgetést vesszük el – a függőleges az oldalé marad
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      wheelAcc += e.deltaX;
      if (Math.abs(wheelAcc) > 60 && e.timeStamp - wheelT > 260) {
        s.target = Math.round(s.target) + Math.sign(wheelAcc);
        wheelAcc = 0;
        wheelT = e.timeStamp;
      }
    };
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("wheel", wheel, { passive: false });

    return () => {
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
      stage.removeEventListener("wheel", wheel);
      if (s.raf) cancelAnimationFrame(s.raf);
      if (curRaf) cancelAnimationFrame(curRaf);
      s.raf = 0;
    };
  }, []);

  // ---- felpróbálás: ha változik a darab vagy a szín, új „mártás" indul ----
  useEffect(() => {
    if (shown && shown.slug === product.slug && shown.color === color) return;
    setPending({ slug: product.slug, color });
  }, [product.slug, color, shown]);

  useEffect(() => {
    if (!pending) return;
    let cancelled = false;
    const anims: Animation[] = [];
    const finish = () => {
      if (cancelled) return;
      setShown(pending);
      setPending(null);
    };
    const img = new window.Image();
    img.src = productImage(pending.slug, pending.color);
    const start = () => {
      if (cancelled) return;
      const nextEl = nextRef.current;
      if (sim.current.reduce || !nextEl || !nextEl.animate) return finish();
      const clip = nextEl.animate([{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }], { duration: SCAN_MS, easing: EASE, fill: "forwards" });
      anims.push(clip);
      anims.push(nextEl.animate([{ transform: "scale(1.012)" }, { transform: "scale(1)" }], { duration: 1250, easing: "ease-out" }));
      if (gridRef.current)
        anims.push(
          gridRef.current.animate(
            [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)", offset: 0.5 }, { clipPath: "inset(100% 0 0 0)" }],
            { duration: SCAN_MS * 1.15, easing: EASE },
          ),
        );
      if (scanRef.current)
        anims.push(
          scanRef.current.animate(
            [
              { top: "0%", transform: "scaleX(.2)", opacity: 0 },
              { top: "6%", transform: "scaleX(1)", opacity: 1, offset: 0.08 },
              { top: "94%", transform: "scaleX(1)", opacity: 1, offset: 0.92 },
              { top: "100%", transform: "scaleX(.2)", opacity: 0 },
            ],
            { duration: SCAN_MS, easing: EASE },
          ),
        );
      clip.finished.then(finish).catch(() => {});
    };
    if (img.decode) img.decode().then(start, start);
    else img.onload = start;
    return () => {
      cancelled = true;
      anims.forEach((a) => a.cancel());
    };
  }, [pending]);

  const shownProduct = shown ? getProduct(shown.slug)! : null;

  return (
    <section className="dye tryon" ref={sectionRef} aria-labelledby="festokad-cim" style={{ ["--vat" as string]: color === "nyers" || color === "rezeda" ? "#6b5a45" : dye.hex }}>
      <div className="wrap tryon__head">
        <p className="eyebrow eyebrow--light">Színpróba a festőkádban</p>
        <h2 id="festokad-cim" className="h2">
          Színek <em>a kertből.</em>
        </h2>
        <p className="dye__sub">Forgasd körbe a darabokat, válassz egyet, aztán mártsd meg bármelyik növényi színünkben.</p>
      </div>

      <div
        className="tryon__stage"
        ref={stageRef}
        tabIndex={0}
        role="region"
        aria-roledescription="körhinta"
        aria-label="Darabok – nyilakkal vagy húzással válthatsz"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(-1);
          }
        }}
      >
        <div className="tryon__ghost" ref={ghostRef} aria-hidden="true">
          <span key={dye.id}>{WORD[dye.id]}</span>
        </div>

        <div className="tryon__arc">
          {Array.from({ length: CARDS }, (_, i) => {
            const p = ITEMS[i % N];
            return (
              <button
                key={i}
                type="button"
                className="tryon__card glass"
                data-i={i}
                aria-label={`${fullName(p)} felpróbálása`}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={productImage(p.slug, colors[p.slug])} alt="" loading="lazy" draggable={false} />
                <span className="tryon__card-name">{p.name}</span>
                <span className="tryon__card-price">{formatPrice(p.price)}</span>
                <span className="tryon__sheen" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div className="tryon__model" aria-live="polite">
          <div className="tryon__layer">
            {shown && shownProduct && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={productImage(shown.slug, shown.color)} alt={`${fullName(shownProduct)}, ${dyes[shown.color].name.toLowerCase()}`} draggable={false} />
            )}
          </div>
          <div className="tryon__layer tryon__layer--next" ref={nextRef}>
            {pending && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={productImage(pending.slug, pending.color)} alt="" draggable={false} />
            )}
          </div>
          <div className="tryon__grid" ref={gridRef} aria-hidden="true" />
          <div className="tryon__scan" ref={scanRef} aria-hidden="true" />
        </div>

        <button type="button" className="tryon__arrow tryon__arrow--prev glass" onClick={() => go(-1)} aria-label="Előző darab">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 3 5 8l5 5" />
          </svg>
        </button>
        <button type="button" className="tryon__arrow tryon__arrow--next glass" onClick={() => go(1)} aria-label="Következő darab">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 3 5 5-5 5" />
          </svg>
        </button>

        <div className="tryon__cursor" ref={cursorRef} data-mode="drag" aria-hidden="true">
          <span className="tryon__cursor-ring" />
          <span className="tryon__cursor-dot" />
          <span className="tryon__cursor-label tryon__cursor-label--try">Próbáld</span>
          <span className="tryon__cursor-label tryon__cursor-label--drag">Húzd</span>
        </div>
      </div>

      <div className="wrap tryon__foot">
        <div className="dye__buy glass">
          <div className="dye__thumb">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={`${product.slug}-${color}`} src={productImage(product.slug, color)} alt="" draggable={false} />
          </div>
          <div className="dye__info">
            <Roll text={fullName(product)} className="dye__name" />
            <Roll text={formatPrice(product.price)} className="dye__price" />
          </div>
          <div className="dye__opt">
            <span className="dye__lbl">Méret</span>
            <div className="dye__chips" role="radiogroup" aria-label="Méret">
              {product.sizes.map((s) => (
                <button key={s} type="button" role="radio" aria-checked={s === size} onClick={() => setSizes((m) => ({ ...m, [product.slug]: s }))}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="dye__opt">
            <span className="dye__lbl">
              Szín · <Roll text={dye.name} />
            </span>
            <div className="dye__dots" role="radiogroup" aria-label="Szín">
              {product.colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={c === color}
                  aria-label={dyes[c].name}
                  title={dyes[c].name}
                  style={{ background: dyes[c].hex }}
                  onClick={() => setColors((m) => ({ ...m, [product.slug]: c }))}
                />
              ))}
            </div>
          </div>
          <button
            type="button"
            className="btn btn--ecru btn--sm dye__add"
            onClick={() => {
              add({ slug: product.slug, color, size });
              setJustAdded(true);
              window.setTimeout(() => setJustAdded(false), 1800);
            }}
          >
            {justAdded ? "Kosárban ✓" : "Kosárba"}
          </button>
        </div>

        <div className="tryon__plant">
          <p className="mono">A szín forrása</p>
          <h3 key={dye.id}>
            {dye.plant}
            {dye.latin && <i>{dye.latin}</i>}
          </h3>
          <p key={`s-${dye.id}`}>{dye.story}</p>
          <Link href={`/bolt/${product.slug}`} className="link">
            A darab részletei
          </Link>
        </div>
      </div>
    </section>
  );
}
