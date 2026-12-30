import type { Metadata } from "next";
import { Checkout } from "@/components/shop/Checkout";

export const metadata: Metadata = { title: "Pénztár", robots: { index: false } };

export default function Page() {
  return <Checkout />;
}
