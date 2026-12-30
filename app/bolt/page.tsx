import type { Metadata } from "next";
import { categories, products, type CategoryId } from "@/lib/products";
import { ShopGrid } from "@/components/shop/ShopGrid";

export const metadata: Metadata = {
  title: "Kollekció",
  description: "Zero waste szabású, növényi festésű ruhák és maradékból varrt kiegészítők – kis szériában, Budapesten varrva.",
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ kategoria?: string }> }) {
  const { kategoria } = await searchParams;
  const initial = categories.some((c) => c.id === kategoria) ? (kategoria as CategoryId) : "mind";
  return (
    <div className="wrap shop">
      <header className="page-head">
        <p className="eyebrow">Kollekció · {products.length} darab</p>
        <h1 className="h1">
          Kevés darab, <em>sokáig.</em>
        </h1>
        <p className="lead">
          Számozott, kis szériás darabok: amit itt látsz, az a műteremben vár, vagy megrendelésre két héten belül elkészül. Minden darabnál megmutatjuk a terítékrajzát is.
        </p>
      </header>
      <ShopGrid initialCategory={initial} />
    </div>
  );
}
