import { priceBreakdown } from "@/lib/products";
import { formatPrice } from "@/lib/format";

/** Átlátható ár: mire megy el a ruha ára. */
export function PriceBars({ price }: { price: number }) {
  return (
    <ul className="pbars">
      {priceBreakdown.map((row, i) => (
        <li key={row.label} style={{ ["--share" as string]: row.share, ["--i" as string]: i }}>
          <div className="pbars__top">
            <span className="pbars__label">{row.label}</span>
            <span className="pbars__val">
              {formatPrice(Math.round((price * row.share) / 10) * 10)} <i>{Math.round(row.share * 100)}%</i>
            </span>
          </div>
          <div className="pbars__track" aria-hidden="true">
            <span />
          </div>
          <p className="pbars__note">{row.note}</p>
        </li>
      ))}
    </ul>
  );
}
