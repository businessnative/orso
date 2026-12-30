import Image from "next/image";
import type { DyeId } from "@/lib/dyes";
import { dyes } from "@/lib/dyes";
import type { Product } from "@/lib/products";
import { fullName } from "@/lib/products";
import { PRODUCT_IMAGE, productImage } from "@/lib/product-images";

/**
 * Termékfotó a választott növényi színben.
 * A képek a scripts/build-product-images.mjs kimenetei (public/products).
 */
export function ProductVisual({
  product,
  color,
  className,
  sizes = "(min-width: 1180px) 25vw, (min-width: 760px) 33vw, 50vw",
  priority = false,
  decorative = false,
}: {
  product: Product;
  color?: DyeId;
  className?: string;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
}) {
  const c = color ?? product.colors[0];
  return (
    <Image
      src={productImage(product.slug, c)}
      alt={decorative ? "" : `${fullName(product)}, ${dyes[c].name.toLowerCase()} színben`}
      width={PRODUCT_IMAGE.width}
      height={PRODUCT_IMAGE.height}
      sizes={sizes}
      priority={priority}
      draggable={false}
      className={`garment ${className ?? ""}`}
    />
  );
}
