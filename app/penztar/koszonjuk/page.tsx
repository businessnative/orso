import type { Metadata } from "next";
import { ThankYou } from "@/components/shop/ThankYou";

export const metadata: Metadata = { title: "Köszönjük a rendelést", robots: { index: false } };

export default function Page() {
  return <ThankYou />;
}
