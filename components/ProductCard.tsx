import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { dyes } from "@/lib/dyes";
import { formatPrice } from "@/lib/format";
import { ProductVisual } from "./ProductVisual";
import { PatternDiagram } from "./PatternDiagram";
import { QuickAdd } from "./shop/QuickAdd";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const color = product.colors[0];
  return (
    <article className="pcard" style={{ ["--i" as string]: index }}>
      <Link href={`/bolt/${product.slug}`} className="pcard__link">
        <div className="pcard__media">
          <ProductVisual product={product} className="pcard__garment" />
          {product.worn ? (
            <Image src={product.worn} alt="" fill sizes="(min-width: 1180px) 25vw, (min-width: 760px) 33vw, 50vw" className="pcard__worn" />
          ) : (
            <div className="pcard__pattern" aria-hidden="true">
              <PatternDiagram type={product.type} color={color} labels={false} />
              <span>0% szabászati hulladék</span>
            </div>
          )}
          {product.badge && <span className="pcard__badge">{product.badge}</span>}
        </div>
        <div className="pcard__body">
          <h3 className="pcard__name">
            {product.name} <span>{product.kind}</span>
          </h3>
          <p className="pcard__price">{formatPrice(product.price)}</p>
        </div>
      </Link>
      <QuickAdd product={product} color={color} />
      <ul className="pcard__dots" aria-label="Elérhető színek">
        {product.colors.map((c) => (
          <li key={c} title={dyes[c].name} style={{ background: dyes[c].hex }}>
            <span className="sr-only">{dyes[c].name}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
