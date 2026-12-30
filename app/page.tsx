import Link from "next/link";
import { products, getProduct, fullName } from "@/lib/products";
import { dyeList } from "@/lib/dyes";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/format";
import { HeroFilm } from "@/components/home/HeroFilm";
import { Assembly } from "@/components/home/Hero";
import { Looks } from "@/components/home/Looks";
import { TryOn } from "@/components/home/TryOn";
import { DyeFilm } from "@/components/home/DyeFilm";
import { ProductCard } from "@/components/ProductCard";
import { ProductVisual } from "@/components/ProductVisual";
import { PriceBars } from "@/components/PriceBars";
import { Reveal } from "@/components/Reveal";
import { Photo } from "@/components/Photo";

const featured = ["tihany-kabat", "orseg-ing", "balaton-ruha", "zemplen-nadrag"].map((s) => getProduct(s)!);
const offcuts = ["mecsek-taska", "csepp-hajgumi", "tisza-sal"].map((s) => getProduct(s)!);
const shirt = getProduct("orseg-ing")!;

// viselt fotók: többféle életkor és alkat – a kép alatt a darab, amit viselnek
const worn = [
  { slug: "tihany-kabat", alt: "Nő mélykék, állógalléros lenkabátban egy világos műteremben" },
  { slug: "zemplen-nadrag", alt: "Ötvenes, ősz hajú nő dióbarna, bő szárú lennadrágban sétál a műteremben" },
  { slug: "orseg-ing", alt: "Férfi nyers színű, állógalléros leningben" },
  { slug: "balaton-ruha", alt: "Nő téglavörös, átlapolt lenruhában egy ablak mellett" },
  { slug: "bakony-melleny", alt: "Negyvenes férfi mohazöld lenmellényben egy munkapadnál" },
  { slug: "hortobagy-kotenyruha", alt: "Hatvanas varrónő nyers színű kötényruhában a varrógépe mellett" },
  { slug: "tokaj-szoknya", alt: "Nő téglavörös, átlapolt szoknyában a szabászasztalnál" },
  { slug: "velence-short", alt: "Nő szalmasárga lenshortban egy balatoni stégen" },
].map((w) => ({ ...w, product: getProduct(w.slug)! }));

const hands = [
  { src: "/editorial/hands-cut.webp", alt: "Kéz sárgaréz ollóval vágja a kék lenszövetet a krétavonalak mentén", cap: "Szabás", text: "Krétával rajzolunk, a szövet széléig. Ami máshol leesne, abból itt zseb lesz." },
  { src: "/editorial/hands-dye.webp", alt: "Indigótól kék kezek csavarják ki a vásznat a festőkád fölött", cap: "Festés", text: "A csülleng zölden jön fel a kádból, és a levegőn kékül meg. Három merítés egy kabát." },
  { src: "/editorial/hands-sew.webp", alt: "Varrónő keze vezeti a lenvásznat a varrógép tűje alatt", cap: "Varrás", text: "Egy ing négy óra a varróasztalon. A gomblyukakat kézzel varrjuk." },
];

const marquee = ["Semmi sem vész kárba", "Számozott darabok", "Növényi festés", "Budapesti atelier", "Élethosszig javítjuk", "Len · kender · hernyóselyem"];

const pillars = [
  {
    n: "01",
    title: "Nulla hulladékos szabás",
    text: "A szabásmintáink kirakósok: a darabok hézag nélkül töltik ki a szövetet. Ami a hagyományos szabásnál a kukába megy, az nálunk zseb, pánt vagy akasztó.",
    href: "/fenntarthatosag#szabas",
    link: "A szabásról",
  },
  {
    n: "02",
    title: "Növényi festés",
    text: "Csülleng, buzér, dióburok, rezeda. Hét szín, mind növényből – kis tételekben, a saját műtermünkben festve, ezért minden darab egy árnyalatnyit más.",
    href: "/fenntarthatosag#festes",
    link: "A festésről",
  },
  {
    n: "03",
    title: "Élethosszig tartó gondoskodás",
    text: "Minden darabot élethosszig javítunk, újrafestünk és méretre igazítunk. Ha megválnál tőle, visszavesszük, és új gazdát keresünk neki.",
    href: "/korforgas",
    link: "A körforgásról",
  },
];

export default function Home() {
  return (
    <>
      <HeroFilm />

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <ul key={k}>
              {marquee.map((m) => (
                <li key={m}>
                  {m}
                  <svg viewBox="0 0 20 20" width="14" height="14">
                    <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="10" cy="10" r="2.4" fill="currentColor" />
                  </svg>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className="manifesto section wrap" aria-labelledby="manifesto-cim">
        <Reveal as="p" className="eyebrow">
          Miért csináljuk
        </Reveal>
        <Reveal as="h2" className="manifesto__text" delay={80}>
          <span id="manifesto-cim">
            Egy átlagos ruha szabásakor a szövet <em>nagyjából 15 százaléka</em> a szabászasztal alatt végzi. Mi addig rajzoljuk a mintát, amíg
            ez a szám <em>nulla</em> nem lesz.
          </span>
        </Reveal>
        <div className="hands">
          {hands.map((h, i) => (
            <Reveal key={h.cap} className={`hands__item hands__item--${i}`} delay={i * 120}>
              <Photo src={h.src} alt={h.alt} ratio="4 / 5" sizes="(min-width: 900px) 33vw, 100vw" />
              <p className="mono">
                0{i + 1} · {h.cap}
              </p>
              <p className="hands__text">{h.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section wrap" aria-labelledby="sorozat-cim">
        <div className="section-head section-head--split">
          <div>
            <Reveal as="p" className="eyebrow">
              2026 ősz · számozott széria
            </Reveal>
            <Reveal as="h2" className="h2" delay={60}>
              <span id="sorozat-cim">
                Kevés darab, <em>sokáig.</em>
              </span>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <Link href="/bolt" className="link">
              Mind a {products.length} darab <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
        <div className="pgrid pgrid--4">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <ProductCard product={p} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <Assembly />

      <section className="campaign section" aria-labelledby="viselve-cim">
        <div className="wrap section-head section-head--split">
          <div>
            <Reveal as="p" className="eyebrow">
              Viselve
            </Reveal>
            <Reveal as="h2" className="h2" delay={60}>
              <span id="viselve-cim">
                Ruhák, amelyek <em>veled érnek.</em>
              </span>
            </Reveal>
          </div>
          <Reveal as="p" className="lead campaign__lead" delay={120}>
            A len az évekkel puhul, a növényi szín mélyül és megnyugszik. Egy ORSÓ-darab a tizedik évében a legszebb – húszévesen és hatvanévesen is.
          </Reveal>
        </div>
        <div className="strip" tabIndex={0} role="region" aria-label="Viselt darabok – vízszintesen görgethető">
          {worn.map((w, i) => (
            <Reveal key={w.slug} className="strip__item" delay={Math.min(i, 4) * 90}>
              <Link href={`/bolt/${w.slug}`}>
                <Photo src={w.product.worn!} alt={w.alt} ratio="4 / 5" sizes="(min-width: 900px) 30vw, 72vw" />
                <span className="campaign__cap">
                  <strong>{fullName(w.product)}</strong>
                  <i>{formatPrice(w.product.price)}</i>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pillars" aria-labelledby="pillerek-cim">
        <div className="wrap section">
          <div className="section-head">
            <Reveal as="p" className="eyebrow">
              Három ígéret
            </Reveal>
            <Reveal as="h2" className="h2" delay={60}>
              <span id="pillerek-cim">
                Amit vállalunk, <em>azt le is írjuk.</em>
              </span>
            </Reveal>
          </div>
          <div className="pillars__grid">
            {pillars.map((p, i) => (
              <Reveal key={p.n} className="pillar" delay={i * 100}>
                <span className="mono">{p.n}</span>
                <h3 className="h3">{p.title}</h3>
                <p>{p.text}</p>
                <Link href={p.href} className="link">
                  {p.link} <span aria-hidden="true">→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="vat" aria-labelledby="kad-cim">
        <DyeFilm />
        <div className="vat__inner wrap">
          <Reveal as="p" className="eyebrow eyebrow--light">
            A festőkádnál
          </Reveal>
          <Reveal as="h2" className="h1 vat__quote" delay={80}>
            <span id="kad-cim">
              Zölden bukkan fel, <em>és a levegőn kékül meg.</em>
            </span>
          </Reveal>
          <Reveal as="p" className="vat__text" delay={160}>
            A csülleng leveléből erjesztett kádban a vászon először zöld. Ahogy kiemeljük, a levegő oxigénje a szemünk láttára fordítja kékre – minden
            merítés egy árnyalattal mélyebbre.
          </Reveal>
        </div>
      </section>

      <TryOn />

      <Looks />

      <section className="mark section wrap" aria-labelledby="kezjegy-cim">
        <div className="mark__photos">
          <Reveal className="mark__photo mark__photo--a">
            <Photo
              src="/editorial/detail-label.webp"
              alt="Kézzel írt sorszámú vászoncímke és piros cérnával hímzett akasztó egy lenruha nyakában"
              ratio="3 / 2"
              sizes="(min-width: 1000px) 40vw, 100vw"
            />
          </Reveal>
          <Reveal className="mark__photo mark__photo--b" delay={140}>
            <Photo
              src="/editorial/detail-button.webp"
              alt="Korozódió gomb és kézzel varrt gomblyuk kékre festett lenvásznon"
              ratio="3 / 2"
              sizes="(min-width: 1000px) 28vw, 100vw"
            />
          </Reveal>
        </div>
        <div className="mark__copy">
          <Reveal as="p" className="eyebrow">
            Kézjegy
          </Reveal>
          <Reveal as="h2" className="h2" delay={60}>
            <span id="kezjegy-cim">
              Minden darab <em>számot kap.</em>
            </span>
          </Reveal>
          <Reveal as="p" className="lead" delay={120}>
            A belső címkére kézzel írjuk a sorszámot, az akasztót piros cérnával hímezzük: ez a mi vörös fonalunk. A gomb korozódió, a gomblyukat kézzel varrjuk,
            és ha tíz év múlva elkopik, ugyanaz a kéz javítja meg, amelyik varrta.
          </Reveal>
          <Reveal delay={180}>
            <Link href="/rolunk" className="btn">
              A műteremről <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="price section wrap" aria-labelledby="ar-cim">
        <div className="price__copy">
          <Reveal as="p" className="eyebrow">
            Átlátható ár
          </Reveal>
          <Reveal as="h2" className="h2" delay={60}>
            <span id="ar-cim">
              Mibe kerül <em>egy ing?</em>
            </span>
          </Reveal>
          <Reveal as="p" className="lead" delay={120}>
            Az {fullName(shirt)} {formatPrice(shirt.price)}. Megmutatjuk, mi van benne, forintra. A legnagyobb tétel a varrónőink munkája – szerintünk egy
            ruha értéke éppen ebben áll.
          </Reveal>
          <Reveal delay={180}>
            <Link href={`/bolt/${shirt.slug}`} className="btn">
              Megnézem az inget <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
        <Reveal className="price__card" delay={100}>
          <div className="price__visual">
            <ProductVisual product={shirt} color="nyers" sizes="(min-width: 1000px) 20vw, 240px" />
          </div>
          <PriceBars price={shirt.price} />
        </Reveal>
      </section>

      <section className="offcuts section" aria-labelledby="maradek-cim">
        <div className="wrap offcuts__grid">
          <div className="offcuts__copy">
            <Reveal as="p" className="eyebrow">
              A maradék maradéka
            </Reveal>
            <Reveal as="h2" className="h2" delay={60}>
              <span id="maradek-cim">
                Ami mégis megmarad, <em>abból táska lesz.</em>
              </span>
            </Reveal>
            <Reveal as="p" className="lead" delay={120}>
              A szövetvégek széléből, a próbadarabokból és a visszavett ruhákból foltvarrott táskák, sálak és hajgumik készülnek. Nincs két egyforma.
            </Reveal>
            <Reveal delay={180}>
              <Link href="/bolt?kategoria=kiegeszitok" className="btn">
                Kiegészítők <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </div>
          <div className="offcuts__items">
            {offcuts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 110} className={`offcuts__item offcuts__item--${i}`}>
                <Link href={`/bolt/${p.slug}`}>
                  <span className="offcuts__frame">
                    <ProductVisual product={p} color={p.colors[i % p.colors.length]} sizes="(min-width: 1000px) 25vw, 50vw" />
                  </span>
                  <span>
                    {fullName(p)} <i>{formatPrice(p.price)}</i>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="visit" aria-labelledby="muhely-cim">
        <div className="visit__bg" aria-hidden="true">
          <Photo src="/editorial/atelier-wide.webp" alt="" ratio="auto" sizes="100vw" />
        </div>
        <div className="wrap visit__grid">
          <div>
            <Reveal as="p" className="eyebrow eyebrow--light">
              Műterem és szalon
            </Reveal>
            <Reveal as="h2" className="h2" delay={60}>
              <span id="muhely-cim">
                Gyere be, <em>nézd meg, hogyan készül.</em>
              </span>
            </Reveal>
            <Reveal as="p" className="visit__lead" delay={120}>
              {site.address.note} Felpróbálhatsz mindent, a méretre igazítást helyben megbeszéljük, a javítanivalót pedig nálunk hagyhatod.
            </Reveal>
            <Reveal delay={180} className="visit__cta">
              <Link href="/kapcsolat" className="btn btn--ecru">
                Időpont próbára <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <Link href="/rolunk" className="link">
                A műteremről
              </Link>
            </Reveal>
          </div>
          <Reveal className="visit__card" delay={140}>
            <p className="mono">Cím</p>
            <address>
              {site.address.zip} {site.address.city},<br />
              {site.address.street}
            </address>
            <p className="mono">Nyitvatartás</p>
            <dl>
              {site.hours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
            <ul className="visit__swatches" aria-label="A hét növényi színünk">
              {dyeList.map((d) => (
                <li key={d.id} style={{ background: d.hex }} title={d.name}>
                  <span className="sr-only">{d.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
