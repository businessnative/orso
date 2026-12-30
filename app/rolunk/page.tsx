import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { Photo } from "@/components/Photo";
import { LookFigure } from "@/components/LookFigure";
import { looks } from "@/lib/looks";

export const metadata: Metadata = {
  title: "Műterem",
  description: "Egy budapesti műterem, ahol egy térben szabunk, varrunk, festünk és javítunk.",
};

const timeline = [
  ["2021", "Egy konyhaasztal", "Az első zero waste szabásminta: egy kabát, amihez addig rajzoltuk a darabokat, amíg semmi nem maradt a szövetből."],
  ["2022", "Az első festőkád", "Megtanultunk csüllenggel kéket festeni. Az első tíz próbából kilenc folt lett – a tizedikből a Tihany színe."],
  ["2023", "Műterem a nyolcadik kerületben", "Kiköltöztünk a konyhából. Szabászasztal, három varrógép, két festőüst – és egy pult, ahol be lehet jönni."],
  ["2024", "Javítás és visszavétel", "Elindult a körforgás-program: azóta minden nálunk vett darabot megjavítunk és visszaveszünk."],
  ["2026", "Tizenkét darab", "Ma tizenkét darabból áll a kollekció. Nem szeretnénk, hogy sokkal több legyen."],
];

const values = [
  ["Kevesebbet, jobban.", "Nincs szezononként új kollekció. Egy darab akkor kerül a polcra, amikor a mintája már nem hagy hulladékot – és ott is marad évekig."],
  ["Látható munka.", "A szabászasztal a próbafülke mellett áll. Aki bejön, látja, ki varrja a ruháját, és mennyi ideig tart."],
  ["Tisztességes ár.", "Minden terméknél megmutatjuk, mire megy el az ára. A legnagyobb tétel a munkabér – szerintünk ennek így kell lennie."],
];

export default function Page() {
  return (
    <>
      <div className="wrap">
        <header className="page-head">
          <p className="eyebrow">A műterem</p>
          <h1 className="h1">
            Egy tér, ahol <em>minden látszik.</em>
          </h1>
          <p className="lead">
            Az ORSÓ egy kis budapesti műterem. Itt rajzoljuk a mintákat, itt szabunk, varrunk, festünk és javítunk – ugyanabban a helyiségben, ahol a ruháinkat
            felpróbálhatod.
          </p>
        </header>
        <Reveal className="page-band">
          <Photo src="/editorial/atelier-interior.webp" alt="Világos műterem magas ablakokkal, rézsínen lógó lenruhákkal és szabászasztallal" ratio="21 / 9" sizes="100vw" priority />
        </Reveal>
      </div>

      <section className="split section wrap" aria-labelledby="nev-cim">
        <Reveal className="split__media split__media--figure">
          <LookFigure look={looks[2]} />
        </Reveal>
        <div className="split__copy">
          <Reveal as="p" className="eyebrow">
            Miért ORSÓ?
          </Reveal>
          <Reveal as="h2" className="h2" delay={60}>
            <span id="nev-cim">
              Mert a szál <em>körbeér.</em>
            </span>
          </Reveal>
          <Reveal className="prose" delay={120}>
            <p>
              Az orsó a legrégebbi textileszközünk: erre tekeredik a szál, mielőtt szövet lesz belőle – és róla tekeredik le, amikor varrunk. Nálunk a
              szál útja nem ér véget a kész ruhánál.
            </p>
            <p>
              Amit eladunk, azt megjavítjuk. Amit kinőttél, azt visszavesszük. Amit már nem lehet hordani, abból táskát, foltot, hajgumit varrunk. A szál
              így újra és újra visszakerül az orsóra.
            </p>
            <p>
              A kékünk a magyar kékfestő hagyományból jön, a szabásaink a régi paraszti ingek logikájából: ott sem dobtak ki semmit, mert a vászon drága
              volt. Mi csak újra megtanultuk, amit a dédanyáink tudtak.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="ertekek-cim">
        <div className="section-head">
          <Reveal as="p" className="eyebrow">
            Amiben hiszünk
          </Reveal>
          <Reveal as="h2" className="h2" delay={60}>
            <span id="ertekek-cim">
              Három mondat, <em>amihez tartjuk magunkat.</em>
            </span>
          </Reveal>
        </div>
        <div className="honest honest--3">
          {values.map(([t, d], i) => (
            <Reveal key={t} className="honest__item" delay={i * 90}>
              <span className="mono">0{i + 1}</span>
              <h3 className="h3">{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="timeline section" aria-labelledby="ido-cim">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Eddig</p>
            <h2 id="ido-cim" className="h2">
              Lassan nőttünk. <em>Szándékosan.</em>
            </h2>
          </div>
          <ol className="timeline__list">
            {timeline.map(([year, title, text], i) => (
              <Reveal as="li" key={year} delay={i * 70}>
                <span className="timeline__year">{year}</span>
                <div>
                  <h3 className="h3">{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-band__inner">
          <h2 className="h2">
            Gyere be. <em>Megmutatjuk, hogyan készül.</em>
          </h2>
          <p className="lead">
            {site.address.zip} {site.address.city}, {site.address.street}
          </p>
          <div className="cta-band__links">
            <Link href="/kapcsolat" className="btn btn--ink">
              Nyitvatartás és útvonal
            </Link>
            <Link href="/bolt" className="link">
              Előbb körülnézek a boltban
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
