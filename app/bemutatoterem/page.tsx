import type { Metadata } from "next";
import { Showroom } from "@/components/showroom/Showroom";
import "@/styles/showroom.css";

export const metadata: Metadata = {
  title: "Bemutatóterem",
  description: "Lépj be az ORSÓ műterem-boltjába: négy fal, rajta a kollekció darabjai – nézz körül, hajolj közelebb, és tedd kosárba, ami megtetszik.",
};

export default function Page() {
  return <Showroom />;
}
