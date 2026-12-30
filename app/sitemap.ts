import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { infoPages } from "@/lib/info";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/bolt",
    "/fenntarthatosag",
    "/korforgas",
    "/rolunk",
    "/kapcsolat",
    ...products.map((p) => `/bolt/${p.slug}`),
    ...infoPages.map((p) => `/informaciok/${p.slug}`),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}`, changeFrequency: "weekly", priority: path === "" ? 1 : 0.7 }));
}
