import type { DyeId } from "./dyes";

export type LookPiece = { slug: string; color: DyeId };
export type Look = { id: string; name: string; note: string; pieces: LookPiece[] };

export const looks: Look[] = [
  {
    id: "muhelynap",
    name: "Műteremnap",
    note: "Ing, bő nadrág, egy táska, amibe minden belefér.",
    pieces: [
      { slug: "orseg-ing", color: "nyers" },
      { slug: "zemplen-nadrag", color: "diohej" },
      { slug: "mecsek-taska", color: "csulleng" },
    ],
  },
  {
    id: "piaci-szombat",
    name: "Piaci szombat",
    note: "Póló és átlapolt szoknya – a sál a kosár fülére is köthető.",
    pieces: [
      { slug: "pilis-polo", color: "csalan" },
      { slug: "tokaj-szoknya", color: "buzer" },
      { slug: "tisza-sal", color: "rezeda" },
    ],
  },
  {
    id: "esti-megnyito",
    name: "Esti megnyitó",
    note: "Kékfestő-kék kabát feketével: ünnepi, de nem jelmez.",
    pieces: [
      { slug: "tihany-kabat", color: "csulleng" },
      { slug: "zemplen-nadrag", color: "gubacs" },
      { slug: "tisza-sal", color: "nyers" },
    ],
  },
  {
    id: "balatoni-hetvege",
    name: "Balatoni hétvége",
    note: "Egy ruha, egy táska, egy hajgumi. Ennyi csomag elég.",
    pieces: [
      { slug: "balaton-ruha", color: "buzer" },
      { slug: "mecsek-taska", color: "rezeda" },
      { slug: "csepp-hajgumi", color: "csulleng" },
    ],
  },
];
