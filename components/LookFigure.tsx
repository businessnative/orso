import Image from "next/image";
import type { Look } from "@/lib/looks";
import { getProduct, type GarmentType } from "@/lib/products";
import { PRODUCT_IMAGE, productImage } from "@/lib/product-images";
import boundsJson from "@/lib/product-bounds.json";

type Bounds = { x: number; y: number; w: number; h: number };
const BOUNDS = boundsJson as Record<string, Bounds>;
const FULL: Bounds = { x: 0.045, y: 0.045, w: 0.91, h: 0.91 };

type Role = "top" | "bottom" | "full" | "acc";

const ROLE: Record<GarmentType, Role> = {
  coat: "top",
  shirt: "top",
  tee: "top",
  vest: "top",
  dress: "full",
  apron: "full",
  trousers: "bottom",
  shorts: "bottom",
  skirt: "bottom",
  tote: "acc",
  scarf: "acc",
  scrunchie: "acc",
};

/** A ruha magassága a figura magasságához képest – ettől lesznek a darabok egymáshoz arányosak. */
const HEIGHT: Record<GarmentType, number> = {
  coat: 0.56,
  shirt: 0.43,
  tee: 0.33,
  vest: 0.36,
  dress: 0.68,
  apron: 0.66,
  trousers: 0.6,
  shorts: 0.27,
  skirt: 0.47,
  tote: 0.27,
  scarf: 0.36,
  scrunchie: 0.085,
};

const FIGURE = { w: 360, h: 660 };
const ASPECT = FIGURE.h / FIGURE.w;
const IMG_ASPECT = PRODUCT_IMAGE.width / PRODUCT_IMAGE.height;

export type Placed = {
  slug: string;
  role: Role;
  z: number;
  /** a kép helye a figura dobozában, százalékban */
  box: { left: number; top: number; width: number; height: number };
  pin: { left: number; top: number };
};

/** Egy szett darabjainak elhelyezése a vállfás figurán. */
export function placeLook(look: Look): Placed[] {
  let acc = 0;
  return look.pieces.map((piece) => {
    const product = getProduct(piece.slug)!;
    const role = ROLE[product.type];
    const b = BOUNDS[piece.slug] ?? FULL;
    const contentH = HEIGHT[product.type];
    let anchorTop = 0.105;
    let centerX = 0.5;
    let z = 2;
    if (role === "bottom") {
      anchorTop = 0.385;
      z = 1;
    } else if (role === "full") {
      z = 1;
    } else if (role === "acc") {
      const right = acc++ === 0;
      centerX = right ? 0.84 : 0.16;
      anchorTop = product.type === "scrunchie" ? 0.78 : product.type === "scarf" ? 0.5 : 0.62;
      z = 3;
    }
    const height = contentH / b.h;
    const width = height * ASPECT * IMG_ASPECT;
    const contentW = b.w * width;
    return {
      slug: piece.slug,
      role,
      z,
      box: {
        left: (centerX - (b.x + b.w / 2) * width) * 100,
        top: (anchorTop - b.y * height) * 100,
        width: width * 100,
        height: height * 100,
      },
      pin: {
        left: Math.min(92, Math.max(8, (centerX + (role === "acc" ? 0 : contentW * 0.0)) * 100)),
        top: (anchorTop + contentH * (role === "bottom" ? 0.62 : 0.42)) * 100,
      },
    };
  });
}

export function LookFigure({ look, className, eager = false }: { look: Look; className?: string; eager?: boolean }) {
  const placed = placeLook(look);
  return (
    <div className={`figure ${className ?? ""}`} aria-hidden="true">
      <svg viewBox="0 0 360 660" className="figure__hanger" focusable="false">
        <g fill="none" stroke="#1a1a1a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M180 62V44a11 11 0 1 0-11-11" />
          <path d="M112 100 180 62l68 38" />
        </g>
      </svg>
      {look.pieces.map((piece, i) => {
        const p = placed[i];
        return (
          <Image
            key={piece.slug}
            src={productImage(piece.slug, piece.color)}
            alt=""
            width={PRODUCT_IMAGE.width}
            height={PRODUCT_IMAGE.height}
            sizes="(min-width: 1100px) 26vw, 60vw"
            loading={eager ? "eager" : "lazy"}
            draggable={false}
            className="figure__piece"
            style={{ left: `${p.box.left}%`, top: `${p.box.top}%`, width: `${p.box.width}%`, height: `${p.box.height}%`, zIndex: p.z }}
          />
        );
      })}
    </div>
  );
}
