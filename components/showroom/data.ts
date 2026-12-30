import type { DyeId } from "@/lib/dyes";
import { getProduct, type Product } from "@/lib/products";

/** Egy darab a falon: a doboz a felvétel százalékában (bal, fent, szélesség, magasság). */
export type Spot = { slug: string; color: DyeId; box: [number, number, number, number]; product: Product };

export type Wall = {
  id: string;
  /** rövid név a fülön */
  tab: string;
  /** felirat a felső sávban */
  label: string;
  src: string;
  alt: string;
  spots: Spot[];
};

/** A felvételek 16:9 arányúak; a dobozokat 1400 × 788-as nézeten mértük ki. */
const W = 1400;
const H = 788;
type Raw = [slug: string, color: DyeId, x0: number, y0: number, x1: number, y1: number];

const spots = (rows: Raw[]): Spot[] =>
  rows.map(([slug, color, x0, y0, x1, y1]) => ({
    slug,
    color,
    product: getProduct(slug)!,
    box: [(x0 / W) * 100, (y0 / H) * 100, ((x1 - x0) / W) * 100, ((y1 - y0) / H) * 100],
  }));

export const ROOM = {
  src: "/showroom/terem.webp",
  alt: "Az ORSÓ műterem-boltja: meszelt falak, halszálkás tölgypadló, a falon fa akasztósoron lógó lenruhák",
};

export const WALLS: Wall[] = [
  {
    id: "kabatok",
    tab: "Kabátok",
    label: "Kabátok & mellények",
    src: "/showroom/fal-kabatok.webp",
    alt: "Három Tihany kabát és három Bakony mellény fa vállfán a műterem falán",
    spots: spots(KABATOK()),
  },
  {
    id: "felsok",
    tab: "Felsők",
    label: "Ingek & pólók",
    src: "/showroom/fal-felsok.webp",
    alt: "Három Őrség ing és három Pilis póló fa vállfán a műterem falán",
    spots: spots([
      ["orseg-ing", "nyers", 104, 222, 350, 552],
      ["pilis-polo", "csalan", 310, 228, 538, 524],
      ["orseg-ing", "csulleng", 494, 222, 738, 550],
      ["pilis-polo", "nyers", 712, 230, 934, 526],
      ["orseg-ing", "buzer", 892, 222, 1150, 554],
      ["pilis-polo", "gubacs", 1118, 230, 1354, 530],
    ]),
  },
  {
    id: "alsok",
    tab: "Alsók & ruhák",
    label: "Nadrágok, szoknyák, ruhák",
    src: "/showroom/fal-alsok.webp",
    alt: "Zemplén nadrágok, Balaton ruhák, Tokaj szoknya és Hortobágy kötényruha a műterem falán",
    spots: spots([
      ["zemplen-nadrag", "diohej", 104, 196, 328, 658],
      ["balaton-ruha", "csulleng", 314, 192, 536, 658],
      ["tokaj-szoknya", "buzer", 514, 198, 730, 580],
      ["hortobagy-kotenyruha", "nyers", 718, 190, 912, 658],
      ["zemplen-nadrag", "gubacs", 902, 198, 1126, 666],
      ["balaton-ruha", "buzer", 1104, 190, 1326, 654],
    ]),
  },
  {
    id: "kiegeszitok",
    tab: "Kiegészítők",
    label: "Táskák & sálak",
    src: "/showroom/fal-kiegeszitok.webp",
    alt: "Három Mecsek táska és három Tisza sál a műterem fa akasztósorán",
    spots: spots([
      ["mecsek-taska", "csulleng", 112, 160, 314, 520],
      ["tisza-sal", "rezeda", 326, 160, 500, 610],
      ["mecsek-taska", "buzer", 512, 164, 714, 522],
      ["tisza-sal", "csulleng", 726, 160, 914, 590],
      ["mecsek-taska", "rezeda", 914, 166, 1116, 526],
      ["tisza-sal", "buzer", 1120, 160, 1310, 594],
    ]),
  },
];

function KABATOK(): Raw[] {
  return [
    ["tihany-kabat", "csulleng", 138, 184, 398, 674],
    ["bakony-melleny", "csalan", 376, 194, 548, 482],
    ["tihany-kabat", "nyers", 522, 184, 768, 678],
    ["bakony-melleny", "diohej", 742, 194, 918, 482],
    ["tihany-kabat", "diohej", 902, 184, 1140, 678],
    ["bakony-melleny", "nyers", 1118, 194, 1298, 482],
  ];
}

export const defaultSize = (p: Product) => p.sizes[p.sizes.length >= 5 ? 2 : 0];
