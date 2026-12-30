# ORSÓ — zero waste divatmárka weboldala és webshopja

Magyar nyelvű márkaoldal és webshop egy fenntartható, zero waste szabással dolgozó divatmárkának.
Next.js (App Router) + TypeScript, külső UI-könyvtár nélkül, saját tervezésű arculattal.

## Indítás

```bash
npm install
```

```bash
npm run dev
```

Éles build: `npm run build`, majd `npm start`. Vercelre beállítás nélkül telepíthető.

## A márka

- **Név:** ORSÓ – az orsó, amelyre a szál újra és újra visszatekeredik (körforgás). *Javaslat; védjegy- és domainellenőrzés szükséges.*
- **Üzenet:** „Semmi sem vész kárba." – a vörös fonal (a magyar szólás szerint: ami mindenen végigvonul) ezt az egy gondolatot jelöli.
- **Színek:** festőműhely-világ. A lap festetlen len (`#EFE9DF`, valódi szövés-textúrával), a tinta dióhéj-fekete (`#241B15`),
  a növényi színeink pedig nagy, teljes szélességű színmezőkként jelennek meg: csülleng (`#1C3353`), buzér (`#8C3425`), dió (`#33251C`),
  rezeda (`#DCB85F`). A vörös fonal (`#B5402D`) vonalként vezet végig az oldalon. A színpróba háttere a kiválasztott festék színére vált.
  A tokenek a `styles/globals.css` elején, az arculati réteg a `styles/brand.css` fájlban van.
- **Betűk:** Cormorant Garamond (címek), Hanken Grotesk (szöveg, ritkított nagybetűs címkék) – a build során saját tárhelyre kerülnek, nincs külső betűhívás.
- **Hang:** tegező, őszinte, jelzők helyett tények.

## Oldalak

| Útvonal | Tartalom |
| --- | --- |
| `/` | Főoldal: mozgóképes nyitókép, dolgozó kezek, viselt fotók, görgetésre kabáttá összeálló szövet, festőkád-film, színpróba, szettek, átlátható ár |
| `/bemutatoterem` | Bemutatóterem: a műterem-bolt négy fala valósághű felvételeken, a darabok rákattintva kosárba tehetők |
| `/bolt` | Terméklista kategória- és színszűrővel, rendezéssel |
| `/bolt/[slug]` | Termékoldal: szín, méret, terítékrajz, anyagminta, árbontás |
| `/kosar`, `/penztar`, `/penztar/koszonjuk` | Kosár, pénztár, visszaigazolás |
| `/fenntarthatosag`, `/korforgas`, `/rolunk`, `/kapcsolat` | Tartalmi oldalak |
| `/informaciok/[slug]` | Szállítás, mérettáblázat, ÁSZF, adatkezelés |
| `/api/rendeles` | Rendelés fogadása: szerveroldali ellenőrzés és végösszeg-számítás |

## Hol mit találsz

- `lib/site.ts` – márkanév, cím, nyitvatartás, elérhetőségek
- `lib/products.ts` – termékek, árak, kategóriák, árbontás
- `lib/dyes.ts` – a hét növényi szín
- `lib/patterns.ts` – terítékrajzok ruhatípusonként
- `lib/looks.ts` – a főoldali szettek
- `lib/shipping.ts` – szállítási és fizetési módok, díjak
- `lib/info.tsx` – ÁSZF, adatkezelés, szállítás, mérettáblázat szövege
- `lib/product-images.ts`, `components/ProductVisual.tsx` – a termékfotók útvonala és megjelenítése
- `components/showroom/` – a bemutatóterem (a falak képei: `public/showroom/`, a darabok helye a képeken: `data.ts`)
- `components/home/` – hős-szakasz, szett-körhinta (`Looks`), térbeli színpróba (`TryOn`)
- `components/MicroInteractions.tsx` – mágneses gombok, kártyadőlés, görgetéscsík
- `styles/` – stíluslapok; a tokenek a `globals.css` elején

## Képek

A termék- és hangulatképek **mesterséges intelligenciával generált illusztrációk** – a valódi kollekció fotóira cserélendők.

- Forrás: `assets/products/{slug}.webp` – festetlen (nyers) termékfotó átlátszó háttérrel, és
  `assets/products/{slug}-{szín}.webp` – ugyanaz a darab az adott növényi színre festve (a festetlen fotóból generálva).
- `node scripts/build-product-images.mjs` ezekből készíti el a `public/photos/` képeit (1200 × 1500 px), frissíti a
  `lib/product-bounds.json` fájlt, és a `lib/dye-swatches.json` fájlba írja a fotókról mért színeket – a `lib/dyes.ts`
  színpöttyei ezekhez igazodnak. Ha egy színhez nincs festett fotó, tartalékként számított színváltozat készül.
- A bemutatóterem felvételei: `public/showroom/` (a terem az ajtóból és a négy fal).
- Új forráskép átvétele: `node scripts/import-generated.mjs <termék-mappa> <hangulatkép-mappa> [festett-változatok-mappa]`; fehér hátterű fotó körbevágása: `node scripts/cutout.mjs be.png ki.png`.
- Hangulatképek: `public/editorial/`; mozgóképek: `public/film/` (a nyitókép asztali és mobil változata, valamint a festőkád-film –
  némák, végtelenítve futnak, megállíthatók, és csökkentett mozgás mellett csak az állókép látszik).

## Élesítés előtt

A működés teljes, de az alábbiak **mintaadatok vagy bekötésre várnak**:

1. **Márkaadatok** (`lib/site.ts`): cégnév, cím, e-mail, telefon, közösségi linkek, domain.
2. **Termékek és szövegek**: a 12 termék, az árak, a példányszámok, a műterem története és a számok kitaláltak – a valós kínálatra kell cserélni.
3. **Fotók**: a termék- és kampányképek generáltak (a képeken szereplő emberek nem valós személyek) – saját fotózásra cserélendők.
4. **Fizetés**: a pénztár bemutató módban fut (a felületen is jelezve). Fizetési szolgáltató (pl. Barion, SimplePay, Stripe) bekötése: `app/api/rendeles/route.ts`.
5. **Rendelések tárolása, visszaigazoló e-mail, számlázás**: ugyanott, `TODO` megjegyzésekkel.
6. **Hírlevél- és kapcsolati űrlap**: a felület kész, a küldés nincs bekötve (`components/Newsletter.tsx`, `components/ContactForm.tsx`).
7. **Csomagautomata-választó**: jelenleg szabad szöveges mező, a szolgáltató térképes választójára cserélendő.
8. **ÁSZF és adatkezelési tájékoztató**: vázlat, jogásszal véglegesítendő.
9. **Környezeti állítások**: az EU zöld állításokra vonatkozó szabályai miatt csak igazolható, konkrét állítás maradjon az oldalon (tanúsítványok, arányok, „0% szabászati hulladék").

## Hozzáférhetőség és teljesítmény

- Billentyűzettel végig kezelhető; a kosárfiók natív `<dialog>`.
- `prefers-reduced-motion` esetén az animációk kikapcsolnak, a tartalom azonnal látszik.
- JavaScript nélkül is olvasható a tartalom (a belépő animációk csak futó JS mellett rejtenek).
- Nincs követő süti és külső erőforrás; a kosár a böngésző helyi tárhelyén él.

## Építsd meg a sajátodat az AI-modelleddel

Töltsd le vagy klónozd a repót, nyisd meg a mappát az AI-fejlesztőeszközödben, és másold be ezt a kérést.

```text
Olvasd el a README.md és az AGENTS.md fájlt, és indítsd el a projektet.
Ebből szeretnék saját változatot. Előbb kérdezz ki, egyszerre egy kérdéssel.
Ezekre térj ki: a márka neve, a termékek és az árak, a színek, a műhely története és az elérhetőség.
Utána cseréld le a mintaadatokat az enyémekre, és futtasd le az ellenőrzést.
Ne találj ki ügyfélvéleményt, eredményt vagy számot. Ami hiányzik, azt kérdezd meg.
A végén mutasd meg az oldalt böngészőben, számítógépes és mobilos méretben is.
```

Ezeket a fájlokat érdemes először átírni: `lib/site.ts`, `lib/products.ts`, `lib/dyes.ts`, `styles/globals.css`.

## Licenc

A kód az MIT licenc szerint szabadon használható és módosítható, lásd a `LICENSE` fájlt. A betűkre és a stock fotókra a saját licencük vonatkozik.
