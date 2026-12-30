"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { looks } from "@/lib/looks";
import { dyes } from "@/lib/dyes";
import { fullName, getProduct } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/components/CartProvider";
import { LookFigure, placeLook } from "@/components/LookFigure";
import { ProductVisual } from "@/components/ProductVisual";

/**
 * „Állítsd össze" – szettek vállfán, körbeforgó sínen.
 * Elöl éles, hátrafelé kisebb és életlenebb; 5 másodpercenként továbblép,
 * húzható, nyilazható, és a jobb oldali panelről darabonként vagy egyben kosárba tehető.
 */

const n = looks.length;
const N = n * Math.ceil(8 / n); // testek száma a körön
const STEP = (Math.PI * 2) / N;
const K = 95;
const C = 2 * Math.sqrt(K);
const FRONT_SCALE = 1.08;
const AUTOPLAY_MS = 5000;

const mod = (a: number, m: number) => ((a % m) + m) % m;
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const defaultSize = (sizes: string[]) => sizes[sizes.length >= 5 ? 2 : 0];

export function Looks() {
  const { add } = useCart();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bodyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cursorRef = useRef<HTMLSpanElement>(null);

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hot, setHot] = useState<string | null>(null);
  const [added, setAdded] = useState<Record<string, boolean>>({});
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [cycle, setCycle] = useState(0);
  const [sweep, setSweep] = useState(0);

  // a rugó állapota szándékosan ref: képkockánként változik, nem kell hozzá újrarajzolni
  const sim = useRef({ cur: -1.15, target: 0, vel: 0, dragging: false, visible: false, raf: 0, last: 0, W: 0, H: 0, mobile: false });
  const flags = useRef({ panelHover: false, engaged: false });

  const look = looks[index];
  const placed = useMemo(() => looks.map(placeLook), []);

  const render = useCallback(() => {
    const s = sim.current;
    const { W, H } = s;
    if (!W) return;
    const cx = W / 2;
    const R = (s.mobile ? 0.78 : 0.62) * W;
    const P = (s.mobile ? 1.9 : 1.65) * W;
    const floor = H - 34;
    const horizon = 0.36 * H;
    for (let a = 0; a < N; a++) {
      const el = bodyRefs.current[a];
      if (!el) continue;
      let phi = mod((a - s.cur) * STEP + Math.PI, Math.PI * 2) - Math.PI;
      if (phi <= -Math.PI) phi += Math.PI * 2;
      const z = R * (1 - Math.cos(phi));
      const persp = P / (P + z);
      const sl = Math.abs(phi) / STEP;
      const scale = persp * (1 + (FRONT_SCALE - 1) * clamp(1 - sl));
      const x = cx + R * Math.sin(phi) * persp;
      const feet = horizon + (floor - horizon) * persp;
      const blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
      const half = (el.offsetWidth * scale) / 2;
      let opacity = clamp((Math.cos(phi) + 0.55) / 0.3);
      if (x + half < -4 || x - half > W + 4) opacity = 0;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${(-(H - feet)).toFixed(1)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(scale * 1000));
      el.style.visibility = opacity < 0.01 ? "hidden" : "visible";
      el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(1)}px)` : "";
      el.dataset.front = String(sl < 0.25);
    }
  }, []);

  const kick = useCallback(() => {
    const s = sim.current;
    if (s.raf) return;
    const frame = (t: number) => {
      s.raf = 0;
      const dt = Math.min(0.034, s.last ? (t - s.last) / 1000 : 1 / 60);
      s.last = t;
      if (!s.dragging) {
        const h = dt / 3;
        for (let i = 0; i < 3; i++) {
          const acc = -K * (s.cur - s.target) - C * s.vel;
          s.vel += acc * h;
          s.cur += s.vel * h;
        }
      }
      const settled = !s.dragging && Math.abs(s.cur - s.target) <= 0.0005 && Math.abs(s.vel) <= 0.0005;
      if (settled) {
        s.cur = s.target;
        s.vel = 0;
      }
      render();
      if (!settled && s.visible) s.raf = requestAnimationFrame(frame);
      else s.last = 0;
    };
    s.raf = requestAnimationFrame(frame);
  }, [render]);

  const moveTo = useCallback(
    (T: number) => {
      sim.current.target = T;
      setIndex(mod(T, n));
      setCycle((c) => c + 1);
      setSweep((v) => v + 1);
      kick();
    },
    [kick],
  );
  const next = useCallback(() => moveTo(Math.round(sim.current.target) + 1), [moveTo]);
  const prev = useCallback(() => moveTo(Math.round(sim.current.target) - 1), [moveTo]);
  const go = useCallback(
    (i: number) => {
      const current = mod(Math.round(sim.current.target), n);
      let d = mod(i - current, n);
      if (d > n / 2) d -= n;
      if (d !== 0) moveTo(Math.round(sim.current.target) + d);
    },
    [moveTo],
  );
  const goBody = useCallback(
    (a: number) => {
      const t = Math.round(sim.current.target);
      let d = mod(a - t, N);
      if (d > N / 2) d -= N;
      if (d !== 0) moveTo(t + d);
    },
    [moveTo],
  );

  const engage = useCallback(() => {
    flags.current.engaged = true;
    setPlaying(false);
  }, []);

  // mérés, láthatóság, belépő
  useEffect(() => {
    const stage = stageRef.current;
    const section = sectionRef.current;
    if (!stage || !section) return;
    const s = sim.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) s.cur = 0;

    const measure = () => {
      const r = stage.getBoundingClientRect();
      s.W = r.width;
      s.H = r.height;
      s.mobile = r.width < 700;
      const modelH = Math.max(200, Math.round((r.height - 34 - 18) / FRONT_SCALE));
      stage.style.setProperty("--model-h", `${modelH}px`);
      render();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);

    const io = new IntersectionObserver(
      ([e]) => {
        s.visible = e.isIntersecting;
        if (s.visible) {
          section.classList.add("is-revealed");
          kick();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(section);
    if (!reduce) setPlaying(true);
    return () => {
      ro.disconnect();
      io.disconnect();
      if (s.raf) cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, [kick, render]);

  // automatikus léptetés
  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      const s = sim.current;
      const f = flags.current;
      if (s.visible && !s.dragging && !document.hidden && !f.panelHover && !f.engaged) next();
      else setCycle((c) => c + 1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [playing, cycle, next]);

  // húzás
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const s = sim.current;
    let startX = 0;
    let startCur = 0;
    let lastX = 0;
    let lastT = 0;
    let v = 0;
    let moved = 0;
    let pid = -1;

    const unit = () => Math.max(s.mobile ? 90 : 120, 0.3 * s.W);
    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if ((e.target as HTMLElement).closest("[data-pin]")) return;
      pid = e.pointerId;
      startX = lastX = e.clientX;
      startCur = s.cur;
      lastT = e.timeStamp;
      v = 0;
      moved = 0;
    };
    const move = (e: PointerEvent) => {
      const cur = cursorRef.current;
      if (cur) cur.style.transform = `translate3d(${e.clientX - stage.getBoundingClientRect().left}px, ${e.clientY - stage.getBoundingClientRect().top}px, 0)`;
      if (e.pointerId !== pid) return;
      const dx = e.clientX - startX;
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
      s.cur = startCur - dx / unit();
      s.target = s.cur;
      kick();
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== pid) return;
      pid = -1;
      if (s.dragging) {
        s.dragging = false;
        stage.classList.remove("is-dragging");
        const flick = clamp((v * 220) / unit(), -1.2, 1.2);
        moveTo(Math.round(s.cur - flick));
        return;
      }
      const body = (e.target as HTMLElement).closest<HTMLElement>("[data-body]");
      if (body && moved <= 6) goBody(Number(body.dataset.body));
    };
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    return () => {
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
    };
  }, [kick, moveTo, goBody]);

  const sizeOf = (slug: string) => sizes[`${look.id}|${slug}`] ?? defaultSize(getProduct(slug)!.sizes);
  const flash = (key: string) => {
    setAdded((a) => ({ ...a, [key]: true }));
    window.setTimeout(() => setAdded((a) => ({ ...a, [key]: false })), 1800);
  };

  const total = look.pieces.reduce((sum, p) => sum + (getProduct(p.slug)?.price ?? 0), 0);

  return (
    <section className="looks" ref={sectionRef} aria-labelledby="szettek-cim">
      <div className="looks__left">
        <div className="looks__head">
          <div>
            <p className="eyebrow">Szettek a sínről</p>
            <h2 id="szettek-cim" className="h2 looks__title">
              Állítsd <em>össze.</em>
            </h2>
          </div>
          <p className="looks__sub">Négy szett, tetőtől talpig. Húzd el a sínt, vagy bökj egy számra a darabért.</p>
          <span className="sr-only" aria-live="polite" aria-atomic="true">
            {index + 1}. szett: {look.name}
          </span>
        </div>

        <div
          className="looks__stage"
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-roledescription="körhinta"
          aria-label="Szettek – nyilakkal vagy húzással válthatsz"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              engage();
              next();
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              engage();
              prev();
            }
          }}
        >
          <div className="looks__rail" aria-hidden="true" />
          {Array.from({ length: N }, (_, a) => {
            const li = a % n;
            const lk = looks[li];
            return (
              <div
                key={a}
                className="looks__body"
                data-body={a}
                ref={(el) => {
                  bodyRefs.current[a] = el;
                }}
                aria-hidden="true"
              >
                <span className="looks__shadow" />
                <div className="looks__figure">
                  <LookFigure look={lk} eager={a < n} />
                  <div className="looks__pins">
                    {lk.pieces.map((piece, i) => {
                      const product = getProduct(piece.slug)!;
                      const pin = placed[li][i].pin;
                      return (
                        <button
                          key={piece.slug}
                          type="button"
                          className="looks__pin"
                          data-pin
                          data-hot={hot === piece.slug}
                          tabIndex={-1}
                          style={{ left: `${pin.left}%`, top: `${pin.top}%`, ["--pi" as string]: i }}
                          onPointerEnter={() => setHot(piece.slug)}
                          onPointerLeave={() => setHot(null)}
                          onClick={() => {
                            engage();
                            setHot(piece.slug);
                            document.getElementById(`szett-sor-${piece.slug}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
                          }}
                        >
                          <span>{i + 1}</span>
                          <em>{product.name}</em>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
          <span key={sweep} className={`looks__sweep${sweep ? " is-sweep" : ""}`} aria-hidden="true" />
          <span className="looks__cursor" ref={cursorRef} aria-hidden="true">
            <span>Húzd</span>
          </span>
        </div>

        <div className="looks__controls">
          <button type="button" className="looks__icon" onClick={() => { engage(); prev(); }} aria-label="Előző szett">
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M25 7H1M7 1L1 7l6 6" />
            </svg>
          </button>
          <div className="looks__ticks">
            {looks.map((l, i) => (
              <button
                key={l.id}
                type="button"
                className={`looks__tick${i < index ? " is-past" : ""}`}
                aria-current={i === index}
                aria-label={`${i + 1}. szett: ${l.name}`}
                onClick={() => { engage(); go(i); }}
              >
                <span className="looks__tick-bar">
                  <span key={i === index ? cycle : "idle"} className={i === index && playing ? "is-run" : ""} />
                </span>
                <span className="looks__tick-label">
                  0{i + 1}
                  <span className="looks__tick-name">&nbsp;&nbsp;{l.name}</span>
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="looks__icon looks__auto"
            aria-pressed={playing}
            aria-label={playing ? "Automatikus lejátszás szüneteltetése" : "Automatikus lejátszás"}
            onClick={() => {
              if (!playing) flags.current.engaged = false;
              setPlaying((p) => !p);
              setCycle((c) => c + 1);
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              {playing ? <path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z" /> : <path d="M7 4.5v15l12.5-7.5z" />}
            </svg>
          </button>
          <button type="button" className="looks__icon" onClick={() => { engage(); next(); }} aria-label="Következő szett">
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 7h24M19 1l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <aside
        className="looks__panel"
        aria-label="A szett darabjai"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") flags.current.panelHover = true;
        }}
        onPointerLeave={() => {
          flags.current.panelHover = false;
        }}
        onChange={engage}
      >
        <div className="looks__panel-head">
          <h3>Ebben a szettben</h3>
          <span className="mono" key={look.id}>
            {look.pieces.length} darab
          </span>
        </div>
        <p className="looks__note" key={`n-${look.id}`}>
          <strong>{look.name}.</strong> {look.note}
        </p>
        <ul className="looks__rows" key={`r-${look.id}`}>
          {look.pieces.map((piece, i) => {
            const product = getProduct(piece.slug)!;
            const key = `${look.id}|${piece.slug}`;
            return (
              <li
                key={piece.slug}
                id={`szett-sor-${piece.slug}`}
                className="looks__row"
                data-hot={hot === piece.slug}
                style={{ ["--i" as string]: i }}
                onPointerEnter={() => setHot(piece.slug)}
                onPointerLeave={() => setHot(null)}
              >
                <span className="looks__num">{i + 1}</span>
                <Link href={`/bolt/${product.slug}`} className="looks__thumb" tabIndex={-1} aria-hidden="true">
                  <ProductVisual product={product} color={piece.color} />
                </Link>
                <div className="looks__info">
                  <Link href={`/bolt/${product.slug}`} className="looks__name">
                    {fullName(product)}
                  </Link>
                  <p className="looks__meta">
                    <span className="dot" style={{ background: dyes[piece.color].hex }} aria-hidden="true" />
                    {dyes[piece.color].name} · {formatPrice(product.price)}
                  </p>
                  {product.sizes.length > 1 && (
                    <label className="looks__size">
                      <span className="sr-only">{fullName(product)} mérete</span>
                      <select value={sizeOf(piece.slug)} onChange={(e) => setSizes((s) => ({ ...s, [key]: e.target.value }))}>
                        {product.sizes.map((sz) => (
                          <option key={sz} value={sz}>
                            {sz}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                </div>
                <button
                  type="button"
                  className="looks__plus"
                  data-done={!!added[key]}
                  aria-label={`${fullName(product)} kosárba, méret: ${sizeOf(piece.slug)}`}
                  onClick={() => {
                    engage();
                    add({ slug: piece.slug, color: piece.color, size: sizeOf(piece.slug) }, 1, { silent: true });
                    flash(key);
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                    {added[key] ? <path d="M2 7.5l3.2 3.2L12 3.6" /> : <path d="M7 1v12M1 7h12" />}
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="looks__bundle">
          <div>
            <span className="mono">A teljes szett</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <button
            type="button"
            className="btn btn--ink btn--full"
            onClick={() => {
              engage();
              look.pieces.forEach((p, i) =>
                add({ slug: p.slug, color: p.color, size: sizeOf(p.slug) }, 1, { silent: i < look.pieces.length - 1 }),
              );
            }}
          >
            Teljes szett kosárba
          </button>
        </div>
      </aside>
    </section>
  );
}
