import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { formatPrice } from "@/lib/format";
import { Reveal } from "@/components/Reveal";
import { Photo } from "@/components/Photo";
import { Spool } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Javítás és visszavétel",
  description: "Megjavítjuk, újrafestjük, visszavesszük: egy ORSÓ-darab útja nem a kukában ér véget.",
};

const services = [
  {
    n: "01",
    title: "Javítás",
    price: "élethosszig díjmentes",
    text: "Kibomlott varrás, leszakadt gomb, elvékonyodott könyök: hozd be vagy küldd el, megvarrjuk. Nem számít, mikor vetted.",
    points: ["Kisebb javítás: díjmentes, 3–5 munkanap", "Nagyobb átalakítás: önköltségi áron, előre megbeszélve", "A foltot a ruhád szabásmaradékából vágjuk, ha még megvan"],
  },
  {
    n: "02",
    title: "Újrafestés",
    price: `${formatPrice(6900)}-tól`,
    text: "A növényi szín él, és idővel fakul. Ha szeretnéd, újra megmártjuk – ugyanabban a színben, vagy egy sötétebben.",
    points: ["Világosból sötétebbre bármikor festhető", "Foltos, kifakult darabokat is vállalunk", "Elkészülés: nagyjából két hét"],
  },
  {
    n: "03",
    title: "Visszavétel",
    price: "15% jóváírás",
    text: "Kinőtted, meguntad, megváltozott az életed? Hozd vissza. Kitisztítjuk, megjavítjuk, és új gazdát keresünk neki a Második élet polcon.",
    points: ["A darab eredeti árának 15%-át levásárolhatod", "Bármilyen állapotban visszavesszük", "Amit már nem lehet hordani, abból táska vagy folt lesz"],
  },
];

const steps = [
  { title: "Írj vagy gyere be", text: "Küldj egy fotót a darabról, vagy tedd le a pultra nyitvatartási időben." },
  { title: "Megnézzük", text: "Megmondjuk, mit tudunk vele kezdeni, mennyi idő, és kerül-e valamibe." },
  { title: "Megvarrjuk", text: "A műteremben javítunk – ugyanazok a kezek, amelyek a ruhát varrták." },
  { title: "Hordod tovább", text: "Átveszed vagy visszaküldjük. A javítás nyoma nem szégyen: történet." },
];

export default function Page() {
  return (
    <>
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">Körforgás</p>
          <h1 className="h1">
            A legjobb ruha az, <em>amit már hordasz.</em>
          </h1>
          <p className="lead">
            Ezért nem csak eladunk: megjavítjuk, újrafestjük és visszavesszük, amit nálunk vettél. Egy ORSÓ-darab útja nem a kukában ér véget.
          </p>
        </header>
        <Reveal className="page-band">
          <Photo src="/editorial/javitas.webp" alt="Kéz varr látható javítást nyers cérnával mélykék lenszöveten" ratio="21 / 9" sizes="100vw" priority />
        </Reveal>
      </div>

      <section className="section wrap services" aria-label="Szolgáltatásaink">
        {services.map((s, i) => (
          <Reveal key={s.n} className="service" delay={i * 100}>
            <div className="service__top">
              <span className="mono">{s.n}</span>
              <span className="service__price">{s.price}</span>
            </div>
            <h2 className="h2">{s.title}</h2>
            <p>{s.text}</p>
            <ul>
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </section>

      <section className="process" aria-labelledby="folyamat-cim">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow eyebrow--light">Így megy</p>
            <h2 id="folyamat-cim" className="h2">
              Négy lépés, <em>semmi papírmunka.</em>
            </h2>
          </div>
          <ol className="process__steps">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 90}>
                <Spool className="process__spool" />
                <span className="mono">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>
          <div className="process__cta">
            <a href={`mailto:${site.email}?subject=Jav%C3%ADt%C3%A1s`} className="btn btn--ecru">
              Javítást kérek <span className="arrow" aria-hidden="true">→</span>
            </a>
            <Link href="/kapcsolat" className="link">
              Nyitvatartás és cím
            </Link>
          </div>
        </div>
      </section>

      <section className="section wrap care" aria-labelledby="gondozas-cim">
        <div className="section-head">
          <p className="eyebrow">Gondozás</p>
          <h2 id="gondozas-cim" className="h2">
            Kevesebb mosás, <em>hosszabb élet.</em>
          </h2>
        </div>
        <div className="honest">
          {[
            ["Szellőztesd, ne mosd.", "A len és a kender nem tartja meg a szagokat. Egy éjszaka a nyitott ablakban sokszor többet ér, mint egy mosás."],
            ["30 fok, kímélő program.", "Hidegebb vízben a növényi szín tovább marad mély, és a szál is kevésbé fárad."],
            ["Teregesd, ne szárítsd.", "A szárítógép a ruha legnagyobb ellensége. A len a levegőn pár óra alatt megszárad."],
            ["Vasalás helyett rázd ki.", "Nedvesen kirázva, vállfán szárítva a len gyűrődése puha és szép. Ha mégis vasalnád: nyirkosan, a fonákján."],
          ].map(([t, d], i) => (
            <Reveal key={t} className="honest__item" delay={i * 80}>
              <span className="mono">0{i + 1}</span>
              <h3 className="h3">{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
