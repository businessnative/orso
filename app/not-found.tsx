import Link from "next/link";
import { getProduct } from "@/lib/products";
import { ProductVisual } from "@/components/ProductVisual";

export default function NotFound() {
  return (
    <div className="wrap notfound">
      <div className="notfound__art" aria-hidden="true">
        <ProductVisual product={getProduct("csepp-hajgumi")!} color="buzer" sizes="130px" decorative />
      </div>
      <p className="eyebrow eyebrow--plain">404</p>
      <h1 className="h1">
        Ez a szál <em>elszakadt.</em>
      </h1>
      <p className="lead">Az oldal, amit keresel, nincs meg – de megvarrjuk. Addig is nézz körül a boltban.</p>
      <div className="thanks__cta">
        <Link href="/bolt" className="btn btn--ink">
          Irány a bolt
        </Link>
        <Link href="/" className="link">
          Vissza a főoldalra
        </Link>
      </div>
    </div>
  );
}
