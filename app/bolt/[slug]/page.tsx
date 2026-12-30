import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fullName, getProduct, products } from "@/lib/products";
import { site } from "@/lib/site";
import { ProductView } from "@/components/shop/ProductView";
import { ProductCard } from "@/components/ProductCard";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: fullName(product), description: `${product.short} ${product.material}.` };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = [
    ...products.filter((p) => p.slug !== product.slug && p.category === product.category),
    ...products.filter((p) => p.slug !== product.slug && p.category !== product.category),
  ].slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: fullName(product),
    description: product.description,
    brand: { "@type": "Brand", name: site.name },
    material: product.material,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "HUF",
      availability: "https://schema.org/InStock",
      url: `${site.url}/bolt/${product.slug}`,
    },
  };

  return (
    <div className="wrap">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <ProductView product={product} />
      <section className="section related" aria-labelledby="kapcsolodo-cim">
        <div className="section-head">
          <p className="eyebrow">Jól megy hozzá</p>
          <h2 id="kapcsolodo-cim" className="h2">
            Ezekkel <em>hordjuk.</em>
          </h2>
        </div>
        <div className="pgrid">
          {related.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
