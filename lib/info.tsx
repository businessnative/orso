import type { ReactNode } from "react";
import Link from "next/link";
import { site } from "./site";
import { formatPrice } from "./format";
import { paymentMethods, shippingMethods } from "./shipping";

export type InfoPage = { slug: string; title: string; lead: string; draft?: boolean; body: ReactNode };

const sizeRows = [
  ["XS", "34", "80–84", "62–66", "88–92"],
  ["S", "36", "84–88", "66–70", "92–96"],
  ["M", "38", "88–94", "70–76", "96–102"],
  ["L", "40–42", "94–102", "76–84", "102–110"],
  ["XL", "44–46", "102–112", "84–94", "110–120"],
];

export const infoPages: InfoPage[] = [
  {
    slug: "szallitas",
    title: "Szállítás és visszaküldés",
    lead: "Újrahasznált dobozban küldünk, és 30 napig gondolkodhatsz.",
    body: (
      <>
        <h2>Szállítási módok</h2>
        <ul>
          {shippingMethods.map((m) => (
            <li key={m.id}>
              <strong>{m.label}</strong> – {m.note}. {m.price === 0 ? "Díjmentes." : `${formatPrice(m.price)}.`}
            </li>
          ))}
        </ul>
        <p>
          {formatPrice(site.freeShippingFrom)} feletti rendelésnél a szállítás ingyenes. Ha egy darab épp nincs a polcon, egy héten belül megvarrjuk – erről
          a rendelés után e-mailben szólunk.
        </p>
        <h2>Fizetés</h2>
        <ul>
          {paymentMethods.map((m) => (
            <li key={m.id}>
              <strong>{m.label}</strong> – {m.note}
              {m.fee ? ` (+ ${formatPrice(m.fee)})` : ""}.
            </li>
          ))}
        </ul>
        <h2>Csomagolás</h2>
        <p>
          Beszállítóinktól és a környék boltjaitól kapott dobozokat használunk újra, a ruhát papírba hajtjuk. Műanyagot nem teszünk a csomagba. Ha
          ajándékba küldöd, kérheted maradék szövetbe csomagolva is.
        </p>
        <h2>Visszaküldés és csere</h2>
        <p>
          A kézhezvételtől számított 30 napon belül indoklás nélkül visszaküldheted a nem hordott darabot. A vételárat a visszaérkezés után legkésőbb 14
          napon belül visszautaljuk. Méretcsere esetén a második szállítást mi álljuk.
        </p>
        <p>
          Mielőtt visszaküldenéd: ha csak egy kis igazítás kellene (szárhossz, megkötő), szívesen megcsináljuk –{" "}
          <Link href="/kapcsolat">írj nekünk</Link>.
        </p>
      </>
    ),
  },
  {
    slug: "merettablazat",
    title: "Mérettáblázat",
    lead: "A zero waste szabás bővebb és szögletesebb – a méreteink ezért több testalkatra is jók.",
    body: (
      <>
        <h2>Betűs méretek</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Méret</th>
                <th scope="col">EU</th>
                <th scope="col">Mell (cm)</th>
                <th scope="col">Derék (cm)</th>
                <th scope="col">Csípő (cm)</th>
              </tr>
            </thead>
            <tbody>
              {sizeRows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  {r.slice(1).map((c) => (
                    <td key={c}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2>Kétméretes darabok</h2>
        <p>
          A műteremkabát, az átlapolt szoknya és a kötényruha két méretben készül: az <strong>1-es</strong> XS–M, a <strong>2-es</strong> L–XXL között jó. A
          bő szabás, a megkötők és a pántok miatt ezek a darabok együtt változnak veled.
        </p>
        <h2>Hogyan mérj?</h2>
        <ul>
          <li>Mell: a legszélesebb ponton, vízszintesen, lazán tartott mérőszalaggal.</li>
          <li>Derék: a legkeskenyebb ponton, a köldök fölött.</li>
          <li>Csípő: a legszélesebb ponton, összezárt lábbal.</li>
        </ul>
        <p>
          Két méret között vagy? Az ingeknél és pólóknál a kisebbet, a nadrágoknál a nagyobbat javasoljuk. Ha bizonytalan vagy,{" "}
          <Link href="/kapcsolat">írd meg a méreteidet</Link>, és segítünk.
        </p>
      </>
    ),
  },
  {
    slug: "aszf",
    title: "Általános Szerződési Feltételek",
    lead: "A webáruház használatának és a vásárlásnak a feltételei.",
    draft: true,
    body: (
      <>
        <h2>1. A szolgáltató adatai</h2>
        <ul>
          <li>Cégnév: {site.legalName}</li>
          <li>
            Székhely: {site.address.zip} {site.address.city}, {site.address.street}
          </li>
          <li>Cégjegyzékszám: [kitöltendő]</li>
          <li>Adószám: [kitöltendő]</li>
          <li>E-mail: {site.email}</li>
          <li>Tárhelyszolgáltató: [kitöltendő]</li>
        </ul>
        <h2>2. A szerződés létrejötte</h2>
        <p>
          A megrendelés elküldésével a vásárló ajánlatot tesz, amelyet a szolgáltató e-mailben igazol vissza. A szerződés a visszaigazolással jön létre,
          magyar nyelven, távollévők között kötött szerződésként.
        </p>
        <h2>3. Árak és fizetés</h2>
        <p>A feltüntetett árak forintban értendők, és tartalmazzák az általános forgalmi adót. A szállítás díja a pénztárban, a rendelés elküldése előtt látható.</p>
        <h2>4. Szállítás</h2>
        <p>
          A szállítási módokat és határidőket a <Link href="/informaciok/szallitas">Szállítás és visszaküldés</Link> oldal tartalmazza.
        </p>
        <h2>5. Elállási jog</h2>
        <p>
          A fogyasztó a termék átvételétől számított 14 napon belül indoklás nélkül elállhat a szerződéstől (45/2014. (II. 26.) Korm. rendelet). Az ORSÓ ezt
          az időt önként 30 napra hosszabbítja. Egyedi méretre igazított termékre az elállási jog nem vonatkozik.
        </p>
        <h2>6. Szavatosság és jótállás</h2>
        <p>[Kellékszavatosság, termékszavatosság és jótállás – a hatályos jogszabályi mintatájékoztató szerint kitöltendő.]</p>
        <h2>7. Panaszkezelés és jogérvényesítés</h2>
        <p>[Panaszkezelés módja, békéltető testület elérhetősége, online vitarendezés – kitöltendő.]</p>
      </>
    ),
  },
  {
    slug: "adatkezeles",
    title: "Adatkezelési tájékoztató",
    lead: "Csak annyi adatot kérünk, amennyi a rendelésed teljesítéséhez kell.",
    draft: true,
    body: (
      <>
        <h2>Az adatkezelő</h2>
        <p>
          {site.legalName}, {site.address.zip} {site.address.city}, {site.address.street} · {site.email}
        </p>
        <h2>Milyen adatokat kezelünk, és miért?</h2>
        <ul>
          <li>
            <strong>Rendelés teljesítése:</strong> név, e-mail-cím, telefonszám, szállítási cím. Jogalap: szerződés teljesítése.
          </li>
          <li>
            <strong>Számlázás:</strong> számlázási név és cím. Jogalap: jogi kötelezettség (számviteli törvény), megőrzés: 8 év.
          </li>
          <li>
            <strong>Hírlevél:</strong> e-mail-cím. Jogalap: hozzájárulás, amely bármikor visszavonható.
          </li>
        </ul>
        <h2>Sütik</h2>
        <p>
          Az oldal nem használ követő vagy hirdetési sütiket. A kosarad tartalmát a böngésződ helyi tárhelyén tároljuk, az nem kerül a szerverünkre, amíg le
          nem adod a rendelést.
        </p>
        <h2>Adatfeldolgozók</h2>
        <p>[Tárhelyszolgáltató, futárszolgálat, fizetési szolgáltató, számlázóprogram, hírlevélküldő – kitöltendő.]</p>
        <h2>A jogaid</h2>
        <p>
          Kérheted az adataidhoz való hozzáférést, azok helyesbítését, törlését vagy a kezelés korlátozását, és tiltakozhatsz az adatkezelés ellen. Panasszal
          a Nemzeti Adatvédelmi és Információszabadság Hatósághoz (NAIH) fordulhatsz.
        </p>
      </>
    ),
  },
];

export const getInfoPage = (slug: string) => infoPages.find((p) => p.slug === slug);
