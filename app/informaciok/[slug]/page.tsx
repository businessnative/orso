import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInfoPage, infoPages } from "@/lib/info";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return infoPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const page = getInfoPage(slug);
  return page ? { title: page.title, description: page.lead } : {};
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  const page = getInfoPage(slug);
  if (!page) notFound();
  return (
    <div className="wrap info">
      <header className="page-head">
        <p className="eyebrow">Tudnivalók</p>
        <h1 className="h1 info__title">{page.title}</h1>
        <p className="lead">{page.lead}</p>
      </header>
      {page.draft && (
        <p className="notice" role="note">
          <strong>Mintaszöveg.</strong> Ez a dokumentum vázlat: élesítés előtt a cégadatokkal ki kell egészíteni, és jogásszal ellenőriztetni kell.
        </p>
      )}
      <div className="prose info__body">{page.body}</div>
    </div>
  );
}
