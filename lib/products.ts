import type { DyeId } from "./dyes";

export type GarmentType =
  | "coat"
  | "shirt"
  | "tee"
  | "trousers"
  | "shorts"
  | "dress"
  | "skirt"
  | "vest"
  | "apron"
  | "tote"
  | "scarf"
  | "scrunchie";

export type CategoryId = "felsok" | "alsok" | "ruhak" | "kabatok" | "kiegeszitok";

export const categories: { id: CategoryId; label: string }[] = [
  { id: "felsok", label: "Felsők" },
  { id: "alsok", label: "Nadrágok & szoknyák" },
  { id: "ruhak", label: "Ruhák" },
  { id: "kabatok", label: "Kabátok & mellények" },
  { id: "kiegeszitok", label: "Kiegészítők" },
];

export type Product = {
  slug: string;
  name: string;
  kind: string;
  type: GarmentType;
  category: CategoryId;
  price: number;
  colors: DyeId[];
  sizes: string[];
  badge?: string;
  short: string;
  description: string;
  material: string;
  weight: string;
  fit: string;
  care: string[];
  /** varrással töltött idő a műteremben, percben */
  sewingMinutes: number;
  /** évente ennyi készül belőle – minden darab sorszámot kap */
  edition: number;
  /** kézműves részletek, amelyektől a darab az, ami */
  details: string[];
  /** hangulatkép a „Viselve" nézethez (public/editorial) */
  worn?: string;
};

const SIZES = ["XS", "S", "M", "L", "XL"];
const TWO = ["1 (XS–M)", "2 (L–XXL)"];
const ONE = ["Egy méret"];

const linenCare = [
  "30 °C-on, kímélő programon mosd, hasonló színekkel.",
  "Szárítógép helyett teregesd – a len a levegőn szárad a legszebben.",
  "A növényi festés él: az első mosásoknál engedhet egy keveset, ez természetes.",
  "Ha bármi történne vele, hozd vissza: élethosszig javítjuk.",
];

export const products: Product[] = [
  {
    slug: "tihany-kabat",
    name: "Tihany",
    kind: "műteremkabát",
    type: "coat",
    category: "kabatok",
    price: 248000,
    colors: ["csulleng", "diohej", "nyers"],
    sizes: TWO,
    badge: "Számozott",
    short: "Tizennégy téglalap, egyetlen vég kézzel festett kender-len – és semmi, ami kárba menne.",
    description: "Az ORSÓ első darabja, azóta is a műterem mércéje. A Tihany szabásmintája kirakós: tizennégy téglalap tölti ki hézag nélkül a 150 × 140 centis szövetet. Ejtett váll, állógallér, öt szarugomb, mély foltzsebek, belül kézzel tisztázott varrások. Egy kabát kilenc órát tölt a varróasztalon – ennyi idő kell ahhoz, hogy évtizedekig szolgáljon.",
    material: "55% kender, 45% len sávoly – Európában termesztve és szőve, a műteremben festve",
    weight: "340 g/m²",
    fit: "Egyenes, bő szabás, lábszárközépig ér. Vastag pulóver is elfér alatta.",
    care: linenCare,
    sewingMinutes: 540,
    edition: 40,
    details: [
      "Kézzel tisztázott francia varrások – bélés nélkül is tökéletes belső",
      "Dupla tűzésű foltzsebek, megerősített sarkokkal",
      "Hímzett sorszám a belső akasztón",
      "Megrendelésre készül, 10–14 nap alatt",
    ],
    worn: "/editorial/viselve-tihany.webp",
  },
  {
    slug: "orseg-ing",
    name: "Őrség",
    kind: "leningg",
    type: "shirt",
    category: "felsok",
    price: 89000,
    colors: ["nyers", "csulleng", "rezeda", "buzer"],
    sizes: SIZES,
    badge: "Új",
    short: "Állógalléros ing mosott lenből, korozógombokkal – minden viseléssel puhább.",
    description: "Egyenes vonalak, állógallér, egyetlen mellzseb. Az Őrség gombolópántja és gallérja a szövet szegélyéből készül: a legerősebb rész oda kerül, ahol a legtöbbet fogod. A gomblyukakat kézzel varrjuk, a gombok korozódióból készülnek – és adunk mellé kettőt tartalékba.",
    material: "100% európai len vászon, kővel mosott",
    weight: "190 g/m²",
    fit: "Laza, uniszex szabás. Ha két méret között vagy, válaszd a kisebbet.",
    care: linenCare,
    sewingMinutes: 240,
    edition: 120,
    details: [
      "Kézzel varrt gomblyukak",
      "Korozódió gombok, két tartalékkal",
      "Szegélyből szabott gallér és gombolópánt",
      "Monogram hímzése kérhető",
    ],
    worn: "/editorial/campaign-shirt.webp",
  },
  {
    slug: "pilis-polo",
    name: "Pilis",
    kind: "póló",
    type: "tee",
    category: "felsok",
    price: 38000,
    colors: ["nyers", "csalan", "gubacs", "buzer"],
    sizes: SIZES,
    short: "Súlyos, sűrű kötésű organikus pamut – az a póló, ami megtartja a formáját.",
    description: "Szögletes szabás, bordás nyakpánt, lapos tűzések. A Pilis kelméje kétszer olyan súlyos, mint egy átlagos pólóé, ezért évek múlva is úgy esik, mint az első napon. A szabásnál megmaradó egyetlen csíkból hajgumi készül – a tiédet a csomagba tesszük.",
    material: "100% organikus pamut jersey, sűrű kötés",
    weight: "280 g/m²",
    fit: "Boxy, kissé rövidített. Mérethű.",
    care: [
      "30 °C-on, kifordítva mosd.",
      "Ne szárítógépezd – fektetve szárítva tartja a formáját.",
      "A növényi festés él: az első mosásoknál engedhet egy keveset.",
      "Ha kibomlik egy varrás, hozd vissza – megjavítjuk.",
    ],
    sewingMinutes: 90,
    edition: 200,
    details: [
      "Lapos, bőrbarát varrások",
      "Vállvarrás megerősítve",
      "A kivágásából készült hajgumi jár hozzá",
    ],
    worn: "/editorial/worn-pilis.webp",
  },
  {
    slug: "zemplen-nadrag",
    name: "Zemplén",
    kind: "bő szárú nadrág",
    type: "trousers",
    category: "alsok",
    price: 119000,
    colors: ["diohej", "gubacs", "nyers", "csulleng"],
    sizes: SIZES,
    short: "Négy egyforma szár, magas derék, mély zsebek – a szárhosszt rád igazítjuk.",
    description: "A Zemplén négy azonos téglalapból áll, ettől esik ilyen nyugodtan és egyenesen. Magas derék, hátul rejtett bőségszabályozó, elöl két mély zseb. A szárhosszt a műteremben vagy a megadott méreted alapján díjmentesen rád igazítjuk.",
    material: "100% európai len sávoly",
    weight: "280 g/m²",
    fit: "Magas derekú, bő szárú. Mérethű.",
    care: linenCare,
    sewingMinutes: 300,
    edition: 90,
    details: [
      "Rejtett bőségszabályozó a derékban",
      "Kézzel felvarrt szárhossz",
      "Korozódió gomb, belső biztonsági gombbal",
      "Díjmentes méretre igazítás",
    ],
    worn: "/editorial/worn-zemplen.webp",
  },
  {
    slug: "balaton-ruha",
    name: "Balaton",
    kind: "midi ruha",
    type: "dress",
    category: "ruhak",
    price: 168000,
    colors: ["csulleng", "buzer", "csalan"],
    sizes: SIZES,
    badge: "Megrendelésre",
    short: "Átlapolt midi ruha egyetlen hosszú megkötővel – háromféleképpen köthető.",
    description: "A Balaton megkötője a szövet teljes szélességéből készül: egyetlen, másfél méteres pánt, amit elöl, hátul vagy kétszer körbetekerve is megköthetsz. Könyékig érő ujj, V-nyak, oldalvarrásba rejtett zsebek. A ferde szegéseket kézzel varrjuk le.",
    material: "100% európai len vászon, kővel mosott",
    weight: "190 g/m²",
    fit: "Enyhén A-vonalú, a megkötővel alakítható.",
    care: linenCare,
    sewingMinutes: 390,
    edition: 60,
    details: [
      "Kézzel levarrt ferdepántos nyakkör",
      "Oldalvarrásba rejtett zsebek",
      "Háromféleképpen köthető megkötő",
      "Megrendelésre készül, 10–14 nap alatt",
    ],
    worn: "/editorial/campaign-dress.webp",
  },
  {
    slug: "tokaj-szoknya",
    name: "Tokaj",
    kind: "átlapolt szoknya",
    type: "skirt",
    category: "alsok",
    price: 109000,
    colors: ["buzer", "rezeda", "gubacs"],
    sizes: TWO,
    short: "Két lap, egy pánt. Együtt változik veled.",
    description: "Az átlapolt szabás miatt a Tokaj négy-öt konfekcióméretet is átfog: ha a tested változik, a szoknyád marad. Két téglalap és egy megkötő – ennél kevesebb vágással nem lehet szoknyát varrni, ennél gondosabban viszont nehezen.",
    material: "100% európai len sávoly",
    weight: "280 g/m²",
    fit: "Állítható derék, lábszárközépig ér.",
    care: linenCare,
    sewingMinutes: 210,
    edition: 80,
    details: [
      "Rejtett belső megkötő, hogy ne nyíljon szét",
      "Kézzel felvarrt alj",
      "Több méretet átfogó, állítható derék",
    ],
    worn: "/editorial/worn-tokaj.webp",
  },
  {
    slug: "bakony-melleny",
    name: "Bakony",
    kind: "mellény",
    type: "vest",
    category: "kabatok",
    price: 129000,
    colors: ["csalan", "diohej", "nyers"],
    sizes: SIZES,
    short: "Háromgombos mellény négy zsebbel – ing és zakó helyett is.",
    description: "Munkaruhák ihlették, de ünnepre is felvehető. A Bakony bélés nélkül készül: belül ugyanolyan rendezett, mint kívül, mert minden varrást kézzel tisztázunk el. Négy foltzseb, három korozógomb.",
    material: "55% kender, 45% len sávoly",
    weight: "340 g/m²",
    fit: "Egyenes szabás, pulóver fölé is felfér.",
    care: linenCare,
    sewingMinutes: 330,
    edition: 70,
    details: [
      "Kézzel tisztázott belső varrások",
      "Négy megerősített foltzseb",
      "Korozódió gombok, tartalékkal",
    ],
    worn: "/editorial/worn-bakony.webp",
  },
  {
    slug: "hortobagy-kotenyruha",
    name: "Hortobágy",
    kind: "kötényruha",
    type: "apron",
    category: "ruhak",
    price: 139000,
    colors: ["nyers", "csulleng", "diohej"],
    sizes: TWO,
    short: "Kötényből ruha: hátul keresztezett pánt, elöl osztott zseb.",
    description: "Póló, ing vagy garbó fölé. A Hortobágyon nincs sem gomb, sem cipzár – nincs, ami elromolhatna. A hátul keresztezett pántok hossza állítható, az osztott zseb elég mély egy könyvnek.",
    material: "100% európai len vászon, sűrű szövésű",
    weight: "240 g/m²",
    fit: "Laza, rétegezhető. A pántok hossza állítható.",
    care: linenCare,
    sewingMinutes: 270,
    edition: 60,
    details: [
      "Állítható, keresztezett pántok",
      "Duplán tűzött, osztott zseb",
      "Gomb és cipzár nélkül",
    ],
    worn: "/editorial/worn-hortobagy.webp",
  },
  {
    slug: "velence-short",
    name: "Velence",
    kind: "rövidnadrág",
    type: "shorts",
    category: "alsok",
    price: 79000,
    colors: ["nyers", "rezeda", "csulleng"],
    sizes: SIZES,
    short: "A Zemplén nadrág nyári párja – ugyanabból a szövetből szabjuk.",
    description: "Ugyanaz a magas derék és mély zseb, rövidebb szárral. Egy Zemplén nadrágnyi szövetből két Velence készül, ezért mindig párban szabjuk: így a szövet itt is az utolsó centiig elfogy.",
    material: "100% európai len vászon, kővel mosott",
    weight: "190 g/m²",
    fit: "Magas derekú, combközépig ér.",
    care: linenCare,
    sewingMinutes: 210,
    edition: 90,
    details: [
      "Rejtett bőségszabályozó a derékban",
      "Kézzel felvarrt szárvég",
      "Korozódió gomb",
    ],
    worn: "/editorial/worn-velence.webp",
  },
  {
    slug: "mecsek-taska",
    name: "Mecsek",
    kind: "foltvarrott táska",
    type: "tote",
    category: "kiegeszitok",
    price: 46000,
    colors: ["csulleng", "buzer", "rezeda"],
    sizes: ONE,
    badge: "Maradékból",
    short: "A szabászasztal széléről: számozott, nincs két egyforma.",
    description: "Minden Mecsek más ruhák szabásából megmaradt csíkokból áll össze. A színt te választod, a foltok rendjét a heti maradék adja. Belül lenvászon bélés és egy kulcstartó pánt, kívül duplán varrt fül: évekig bírja a mindennapokat.",
    material: "Len- és kendersávoly a műterem szabásmaradékából, lenvászon bélés",
    weight: "változó",
    fit: "38 × 40 cm, vállra vehető fül.",
    care: linenCare,
    sewingMinutes: 150,
    edition: 150,
    details: [
      "Minden darab egyedi foltkiosztással",
      "Lenvászon bélés belső zsebbel",
      "Duplán varrt, megerősített fülek",
    ],
    worn: "/editorial/worn-mecsek.webp",
  },
  {
    slug: "tisza-sal",
    name: "Tisza",
    kind: "lensál",
    type: "scarf",
    category: "kiegeszitok",
    price: 58000,
    colors: ["csulleng", "rezeda", "buzer", "nyers"],
    sizes: ONE,
    short: "Len és hernyóselyem, vágás nélkül – kézzel csomózott rojttal.",
    description: "A Tisza a szövet teljes szélessége, egyetlen vágás nélkül. A len tartást ad neki, a selyem fényt: könnyű, mégis melegít. A két végét kézzel rojtozzuk és csomózzuk – itt valóban egyetlen szál sem megy kárba.",
    material: "70% len, 30% hernyóselyem, lazán szőtt",
    weight: "110 g/m²",
    fit: "65 × 200 cm",
    care: linenCare,
    sewingMinutes: 120,
    edition: 120,
    details: [
      "Kézzel csomózott rojt",
      "Vágás nélküli, teljes szövetszélesség",
      "Növényi festés, tételenként egyedi árnyalat",
    ],
    worn: "/editorial/worn-tisza.webp",
  },
  {
    slug: "csepp-hajgumi",
    name: "Csepp",
    kind: "hajgumi",
    type: "scrunchie",
    category: "kiegeszitok",
    price: 9800,
    colors: ["buzer", "csulleng", "rezeda", "csalan", "nyers", "gubacs"],
    sizes: ONE,
    badge: "Maradékból",
    short: "A legkisebb darabunk – a pólók és sálak kivágásából.",
    description: "Amikor egy szabásból megmarad egy tenyérnyi csík, abból Csepp lesz. Apróság, de ezekből az apróságokból áll össze a nulla. Kézzel zárjuk le, hogy a varrás ne látsszon.",
    material: "Len-selyem és organikus pamut a műterem szabásmaradékából",
    weight: "—",
    fit: "Egy méret",
    care: ["Kézzel vagy mosózsákban, 30 °C-on mosd."],
    sewingMinutes: 20,
    edition: 400,
    details: [
      "Kézzel lezárt, láthatatlan varrás",
      "Természetes kaucsuk gumi",
    ],
  },
];

export const fullName = (p: Product) => `${p.name} ${p.kind}`;

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Átlátható ár: a bruttó ár megoszlása (minta arányok). */
export const priceBreakdown = [
  { label: "Szabás és varrás", share: 0.33, note: "mesterszintű varrás, tisztességes bérrel, a saját műtermünkben" },
  { label: "Alapanyag", share: 0.21, note: "európai len és kender, hernyóselyem, organikus pamut" },
  { label: "ÁFA", share: 0.21, note: "27% – ez az államé" },
  { label: "Műterem", share: 0.1, note: "bérleti díj, gépek, energia" },
  { label: "Növényi festés", share: 0.09, note: "festőnövények, víz, kézzel végzett festés" },
  { label: "Ami nálunk marad", share: 0.06, note: "ebből fejlesztünk, és ebből javítunk élethosszig" },
] as const;
