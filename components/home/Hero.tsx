"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { dyes } from "@/lib/dyes";
import { productImage } from "@/lib/product-images";
import bounds from "@/lib/product-bounds.json";

/**
 * Hős-szakasz: egy vég szövetből a szemed előtt lesz kabát.
 * A görgetés vezérli az összeállást, az egér finom, rugós parallaxist ad a rétegeknek.
 */

type Piece = {
  id: string;
  a: [number, number, number, number]; // x, y, w, h a szöveten
  b: [number, number]; // bal felső sarok a kész kabáton
  rot?: number;
  shade: number; // -1..1: sötétítés / világosítás a kész kabáton
  fade?: number; // a kész kabáton ennyire látszik
  label?: string;
};

// A sorrend a rétegrend: ami később jön, az kerül felülre.
const PIECES: Piece[] = [
  { id: "hata", a: [0, 0, 60, 100], b: [45, 20], shade: -0.42, label: "HÁTA" },
  { id: "belso-b", a: [110, 100, 20, 40], b: [49, 46], shade: -0.3, fade: 0 },
  { id: "belso-j", a: [130, 100, 20, 40], b: [81, 46], shade: -0.3, fade: 0 },
  { id: "akaszto", a: [140, 80, 10, 20], b: [70, 9], shade: -0.2 },
  { id: "ujj-b", a: [0, 100, 45, 40], b: [0, 20], shade: -0.16, label: "UJJA" },
  { id: "ujj-j", a: [45, 100, 45, 40], b: [105, 20], shade: -0.16, label: "UJJA" },
  { id: "eleje-j", a: [90, 0, 30, 100], b: [75, 20], shade: 0, label: "ELEJE" },
  { id: "eleje-b", a: [60, 0, 30, 100], b: [45, 20], shade: 0.04, label: "ELEJE" },
  { id: "mandzsetta-b", a: [140, 0, 10, 40], b: [0, 20], shade: -0.36 },
  { id: "mandzsetta-j", a: [140, 40, 10, 40], b: [140, 20], shade: -0.36 },
  { id: "zseb-b", a: [90, 100, 20, 20], b: [50, 92], shade: 0.07, label: "ZSEB" },
  { id: "zseb-j", a: [90, 120, 20, 20], b: [80, 92], shade: 0.07, label: "ZSEB" },
  { id: "galler", a: [120, 0, 10, 100], b: [70, 20], shade: 0.2 },
  { id: "gombolas", a: [130, 0, 10, 100], b: [70, 20], shade: -0.28, fade: 0 },
];

const FABRIC = dyes.csulleng.hex;

// a kész kabát fotója: a ruha 150 egység magas, a jelenet közepére igazítva
const COAT = bounds["tihany-kabat"];
const PHOTO_H = 152 / COAT.h;
const PHOTO_W = PHOTO_H * 0.8;
const PHOTO_X = 75 - (COAT.x + COAT.w / 2) * PHOTO_W;
const PHOTO_Y = 72 - (COAT.y + COAT.h / 2) * PHOTO_H;
const CX = 75;
const CY = 70;

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const STEPS = [
  { n: "01", title: "Egy vég szövet", text: "150 × 140 cm kender-len sávoly." },
  { n: "02", title: "Tizennégy darab", text: "Minden vágás két darabot szolgál." },
  { n: "03", title: "Egy kabát", text: "Tihany. Szabászati hulladék: nulla." },
];

export function Assembly() {
  const sectionRef = useRef<HTMLElement>(null);
  const pieceRefs = useRef<(SVGGElement | null)[]>([]);
  const layerRefs = useRef<(HTMLElement | null)[]>([]);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const guidesRef = useRef<SVGGElement>(null);
  const groupRef = useRef<SVGGElement>(null);
  const photoRef = useRef<SVGImageElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let raf = 0;
    let visible = true;
    let progress = -1;
    let lastStep = -1;

    // rugók a parallaxishoz (ζ ≈ 0,95)
    const K = 70;
    const C = 2 * 0.95 * Math.sqrt(K);
    const travel = [10, 22, 34]; // px: jelenet, szöveg, címkék
    const springs = travel.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    const pointer = { x: 0, y: 0 };
    let lastT = 0;

    const renderPieces = (p: number) => {
      const explode = smooth(0.04, 0.3, p);
      PIECES.forEach((pc, i) => {
        const el = pieceRefs.current[i];
        if (!el) return;
        const [ax, ay, w, h] = pc.a;
        const delay = (i / PIECES.length) * 0.22;
        const join = easeInOut(clamp((p - 0.32 - delay) / 0.4));
        // szétcsúszás: a szövet közepétől kifelé
        const ox = (ax + w / 2 - CX) * 0.2;
        const oy = (ay + h / 2 - CY) * 0.2;
        const jitter = ((i * 37) % 9) - 4;
        const x = (ax + ox * explode) * (1 - join) + pc.b[0] * join;
        const y = (ay + oy * explode) * (1 - join) + pc.b[1] * join;
        const r = jitter * explode * (1 - join) + (pc.rot ?? 0) * join;
        el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${r.toFixed(2)}deg)`;
        el.style.setProperty("--join", join.toFixed(3));
        el.style.opacity = String(1 - (1 - (pc.fade ?? 1)) * join);
      });
      if (groupRef.current) {
        // a kész kabát kisebb, mint a szövet volt – finoman ráközelítünk
        const zoom = 1 + 0.2 * smooth(0.36, 0.9, p);
        groupRef.current.style.transform = `translate(0px, ${(10 * smooth(0.36, 0.9, p)).toFixed(2)}px) scale(${zoom.toFixed(4)})`;
        groupRef.current.style.opacity = String(1 - smooth(0.86, 0.97, p));
      }
      if (photoRef.current) {
        // a téglalapokból a szemed előtt lesz valódi kabát
        const show = smooth(0.82, 0.96, p);
        photoRef.current.style.opacity = String(show);
        photoRef.current.style.transform = `scale(${(1.08 - 0.08 * show).toFixed(4)})`;
      }
      if (guidesRef.current) guidesRef.current.style.opacity = String(1 - smooth(0.02, 0.14, p));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(3)})`;
      const step = p < 0.2 ? 0 : p < 0.74 ? 1 : 2;
      if (step !== lastStep) {
        lastStep = step;
        stepRefs.current.forEach((el, i) => el?.setAttribute("data-on", String(i === step)));
        section.setAttribute("data-step", String(step));
      }
    };

    const measure = () => {
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      return total > 0 ? clamp(-rect.top / total) : 0;
    };

    const frame = (t: number) => {
      raf = 0;
      const dt = Math.min(0.034, lastT ? (t - lastT) / 1000 : 1 / 60);
      lastT = t;
      const target = reduce ? 1 : measure();
      let moving = false;
      if (Math.abs(target - progress) > 0.0005) {
        // enyhe csillapítás, hogy a görgő ne „rángassa" a darabokat
        progress = progress < 0 ? target : progress + (target - progress) * Math.min(1, dt * 9);
        renderPieces(progress);
        moving = true;
      }
      if (fine && !reduce) {
        springs.forEach((s, i) => {
          const tx = -pointer.x * travel[i];
          const ty = -pointer.y * travel[i] * 0.6;
          for (let k = 0; k < 2; k++) {
            const h = dt / 2;
            s.vx += (-K * (s.x - tx) - C * s.vx) * h;
            s.vy += (-K * (s.y - ty) - C * s.vy) * h;
            s.x += s.vx * h;
            s.y += s.vy * h;
          }
          if (Math.abs(s.x - tx) + Math.abs(s.y - ty) + Math.abs(s.vx) + Math.abs(s.vy) > 0.02) moving = true;
          const el = layerRefs.current[i];
          if (el) el.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0)`;
        });
      }
      if (moving && visible) kick();
      else lastT = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onPointer = (e: PointerEvent) => {
      pointer.x = e.clientX / window.innerWidth - 0.5;
      pointer.y = e.clientY / window.innerHeight - 0.5;
      kick();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(section);

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    if (fine) window.addEventListener("pointermove", onPointer, { passive: true });
    kick();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      window.removeEventListener("pointermove", onPointer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" ref={sectionRef} data-step="0" aria-labelledby="szabas-cim">
      <div className="hero__sticky">
        <div className="hero__grid wrap">
          <div
            className="hero__copy"
            ref={(el) => {
              layerRefs.current[1] = el;
            }}
          >
            <p className="eyebrow">A szabásminta</p>
            <h2 id="szabas-cim" className="display hero__title">
              Egy vég szövet. <em>Egy kabát.</em>
            </h2>
            <p className="lead hero__lead">
              Görgess: megmutatjuk, hogyan lesz tizennégy téglalapból kabát úgy, hogy a szabászasztalon semmi nem marad.
            </p>
            <div className="hero__cta">
              <Link href="/bolt/tihany-kabat" className="btn btn--ink">
                A Tihany kabát <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <Link href="/fenntarthatosag#szabas" className="link">
                A szabásról
              </Link>
            </div>
          </div>

          <div className="hero__stage">
            <div
              className="hero__scene"
              ref={(el) => {
                layerRefs.current[0] = el;
              }}
            >
              <svg viewBox="-22 -20 194 180" className="hero__svg" role="img" aria-label="Egy 150 × 140 centiméteres szövet tizennégy téglalapra szabva, amelyek görgetésre hulladék nélkül kabáttá állnak össze.">
                <g ref={guidesRef} className="hero__guides">
                  <path d="M0 -8H150M0 -11V-5M150 -11V-5M-8 0V140M-11 0H-5M-11 140H-5" />
                  <text x="75" y="-11">150 CM</text>
                  <text x="-11" y="70" transform="rotate(-90 -11 70)">
                    140 CM
                  </text>
                </g>
                <g ref={groupRef} style={{ transformOrigin: "75px 70px" }}>
                {PIECES.map((pc, i) => {
                  const [ax, ay, w, h] = pc.a;
                  return (
                    <g
                      key={pc.id}
                      ref={(el) => {
                        pieceRefs.current[i] = el;
                      }}
                      className="hero__piece"
                      style={{
                        transform: `translate(${ax}px, ${ay}px)`,
                        transformOrigin: `${w / 2}px ${h / 2}px`,
                        ["--shade" as string]: Math.abs(pc.shade),
                      }}
                    >
                      <rect width={w} height={h} fill={FABRIC} />
                      <rect width={w} height={h} fill="url(#o-weave)" />
                      <rect width={w} height={h} className="hero__shade" fill={pc.shade < 0 ? "#080c1a" : "#fff6e0"} />
                      <rect x=".5" y=".5" width={w - 1} height={h - 1} className="hero__cut" />
                      {pc.label && (
                        <text x={w / 2} y={h / 2 + 1.4} className="hero__label">
                          {pc.label}
                        </text>
                      )}
                    </g>
                  );
                })}
                </g>
                <image
                  ref={photoRef}
                  href={productImage("tihany-kabat", "csulleng")}
                  x={PHOTO_X}
                  y={PHOTO_Y}
                  width={PHOTO_W}
                  height={PHOTO_H}
                  className="hero__photo"
                  style={{ opacity: 0, transformOrigin: "75px 72px" }}
                />
              </svg>
            </div>
            <div
              className="hero__chips"
              aria-hidden="true"
              ref={(el) => {
                layerRefs.current[2] = el;
              }}
            >
              <span>Maradék nélkül</span>
              <span>Növényi festés</span>
              <span>№ 01 — Tihany</span>
            </div>
          </div>

          <div className="hero__meta">
            <ol className="hero__steps">
              {STEPS.map((s, i) => (
                <li
                  key={s.n}
                  data-on={i === 0}
                  ref={(el) => {
                    stepRefs.current[i] = el;
                  }}
                >
                  <span className="mono">{s.n}</span>
                  <strong>{s.title}</strong>
                  <span className="hero__step-text">{s.text}</span>
                </li>
              ))}
            </ol>
            <div className="hero__bar" aria-hidden="true">
              <span ref={barRef} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
