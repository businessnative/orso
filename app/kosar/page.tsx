import type { Metadata } from "next";
import { CartPage } from "@/components/shop/CartPage";

export const metadata: Metadata = { title: "Kosár", robots: { index: false } };

export default function Page() {
  return <CartPage />;
}
