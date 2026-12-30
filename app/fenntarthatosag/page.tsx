import type { Metadata } from "next";
import Link from "next/link";
import { dyeList } from "@/lib/dyes";
import { patterns } from "@/lib/patterns";
import { PatternDiagram } from "@/components/PatternDiagram";
import { getProduct } from "@/lib/products";
import { ProductVisual } from "@/components/ProductVisual";
import { Reveal } from "@/components/Reveal";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = {
  title: "Fenntarthatóság",
  description: "Hogyan szabunk hulladék nélkül, miből varrunk, mivel festünk – és mit nem tudunk még megoldani.",
};

const materials = [
  {
    name: "Len",
    share: "a kollekció nagyjából kétharmada",
    text: "Európában termesztett és szőtt len. Öntözés nélkül megterem, és minden mosással puhább lesz. Gyűrődik – szerintünk ez a szépsége.",
  },
  {
    name: "Kender",
    share: "kabátok, mellények",
    text: "A legerősebb természetes szálunk. Lennel keverve sávolyba szőve évtizedekig bírja, és a talajt is jobb állapotban hagyja, mint ahogy találta.",
  },
  {
    name: "Organikus pamut",
    share: "pólók, hajgumik",
    text: "Csak ott használjuk, ahol rugalmas kelme kell. Tanúsított forrásból vesszük, és a tanúsítvány számát a termék címkéjén megtalálod.",
  },
];

const honest = [
  {
    title: "A cérnánk még nem tökéletes.",
    text: "A varratok tartóssága miatt poliészter magú cérnát használunk. Keressük a tisztán természetes alternatívát, ami kibírja a javításokat is.",
  },
  {
    title: "A szállításnak lábnyoma van.",
    text: "Újrahasznált dobozban küldünk, de a futár így is autóval jön. Ezért kérünk meg: ha teheted, gyere be érte a műterembe.",
  },
  {
    title: "A növényi festék fakul.",
    text: "Lassabban, mint gondolnád, de fakul. Mi ezt nem hibának látjuk – és ha zavar, újrafestjük a darabot.",
  },
  {
    title: "Nulla hulladék ≠ nulla hatás.",
    text: "A szabászati hulladékunk nulla. A ruha elkészítéséhez viszont víz, energia és föld kell. A legfenntarthatóbb ruha az, amit már hordasz.",
  },
];

export default function Page() {
  const coat = patterns.coat;
  return (
    <>
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">Fenntarthatóság</p>
          <h1 className="h1">
            Nem ígérünk tökéleteset. <em>Megmutatjuk, mit csinálunk.</em>
          </h1>
          <p className="lead">
            A „fenntartható" szó önmagában semmit nem jelent. Ezért ezen az oldalon nem jelzőket találsz, hanem azt, hogyan szabunk, miből varrunk, mivel
            festünk – és azt is, ami még nem megy.
          </p>
        </header>
        <Reveal className="page-band">
          <Photo
            src="/editorial/atelier-table.webp"
            alt="Szabászasztal felülről: kékre festett lenszövet, krétával téglalapokra osztva"
            ratio="21 / 9"
            sizes="100vw"
            priority
          />
        </Reveal>
      </div>

      <section className="split section wrap" id="szabas" aria-labelledby="szabas-cim">
        <Reveal className="split__media split__media--pattern">
          <PatternDiagram type="coat" color="csulleng" />
        </Reveal>
        <div className="split__copy">
          <Reveal as="p" className="eyebrow">
            01 · Szabás
          </Reveal>
          <Reveal as="h2" className="h2" delay={60}>
            <span id="szabas-cim">
              A minta <em>kirakós.</em>
            </span>
          </Reveal>
          <Reveal className="prose" delay={120}>
            <p>
              A hagyományos szabásnál a szabásdarabok ívei között kis háromszögek, félholdak maradnak: ez a szövet nagyjából 15 százaléka, ami a
              legtöbb varrodában hulladékként végzi.
            </p>
            <p>
              Mi a mintát tervezzük a szövethez, nem fordítva. A Tihany kabát {coat.pieces.length} darabja egy {coat.w} × {coat.h} centis szövetet tölt
              ki hézag nélkül: ami máshol leesne, abból nálunk zseb, mandzsetta és akasztó lesz.
            </p>
            <p>Ezért szögletesebbek a ruháink – és ezért áll mindegyik egy kicsit máshogy, mint amit megszoktál.</p>
          </Reveal>
        </div>
      </section>

      <section className="section wrap" id="anyagok" aria-labelledby="anyagok-cim">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">
            02 · Anyagok
          </Reveal>
          <Reveal as="h2" className="h2" delay={60}>
            <span id="anyagok-cim">
              Három szál, <em>semmi más.</em>
            </span>
          </Reveal>
        </div>
        <Reveal className="page-band">
          <Photo src="/editorial/fabric-stack.webp" alt="Hét növényi színre festett, összehajtott lenszövet egymásra rakva" ratio="21 / 9" sizes="100vw" />
        </Reveal>
        <div className="cards3">
          {materials.map((m, i) => (
            <Reveal key={m.name} className="mcard" delay={i * 100}>
              <svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="200" height="120" fill={["#D9CEB9", "#B9AC8F", "#E6DFD0"][i]} filter="url(#o-linen)" />
              </svg>
              <p className="mono">{m.share}</p>
              <h3 className="h3">{m.name}</h3>
              <p>{m.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="dyes section" id="festes" aria-labelledby="festes-cim">
        <div className="wrap">
          <div className="section-head">
            <Reveal as="p" className="eyebrow eyebrow--light">
              03 · Festés
            </Reveal>
            <Reveal as="h2" className="h2" delay={60}>
              <span id="festes-cim">
                Hét szín, <em>mind növényből.</em>
              </span>
            </Reveal>
            <Reveal as="p" className="dyes__lead" delay={120}>
              Kis tételekben festünk a saját műtermünkben. Ezért két Őrség ing sosem pontosan egyforma – és ezért tudjuk megmondani, mi van a ruhádban.
            </Reveal>
          </div>
          <Reveal className="page-band dyes__photo">
            <Photo src="/editorial/dye-vat.webp" alt="Két kéz lenszövetet emel ki az indigókék festőkádból" ratio="21 / 9" sizes="100vw" />
          </Reveal>
          <ul className="dyes__list">
            {dyeList.map((d, i) => (
              <Reveal as="li" key={d.id} delay={i * 60}>
                <span className="dyes__chip" style={{ background: d.hex }} aria-hidden="true" />
                <div>
                  <h3>
                    {d.name} <i>{d.plant}{d.latin ? ` · ${d.latin}` : ""}</i>
                  </h3>
                  <p>{d.story}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="oszinten-cim">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">
            04 · Őszintén
          </Reveal>
          <Reveal as="h2" className="h2" delay={60}>
            <span id="oszinten-cim">
              Amit még <em>nem tudunk.</em>
            </span>
          </Reveal>
        </div>
        <div className="honest">
          {honest.map((h, i) => (
            <Reveal key={h.title} className="honest__item" delay={i * 80}>
              <span className="mono">0{i + 1}</span>
              <h3 className="h3">{h.title}</h3>
              <p>{h.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <div className="cta-band__garment" aria-hidden="true">
            <ProductVisual product={getProduct("tihany-kabat")!} color="nyers" sizes="140px" decorative />
          </div>
          <h2 className="h2">
            Kérdezz bátran. <em>Válaszolunk.</em>
          </h2>
          <div className="cta-band__links">
            <Link href="/kapcsolat" className="btn btn--ink">
              Írj nekünk
            </Link>
            <Link href="/korforgas" className="link">
              Javítás és visszavétel
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
