import type { DyeId } from "./dyes";
import revisions from "./photo-revisions.json";

/**
 * Termékfotók: public/photos/{slug}-{color}.webp
 * 1200 × 1500 px (4:5), átlátszó háttér, a ruha középre igazítva tölti ki a képet.
 * A képeket a scripts/build-product-images.mjs állítja elő a forrásfotókból.
 * Ha egy darab fotója lecserélődik, a lib/photo-revisions.json-ban léptetett szám új fájlnevet ad neki (…-v2.webp),
 * így a képgyorsítótárak biztosan nem a régit mutatják.
 */
export const PRODUCT_IMAGE = { width: 1200, height: 1500 } as const;

export function productImage(slug: string, color: DyeId): string {
  const rev = (revisions as Record<string, number>)[slug];
  return `/photos/${slug}-${color}${rev ? `-v${rev}` : ""}.webp`;
}
