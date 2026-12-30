export type DyeId = "nyers" | "csulleng" | "buzer" | "diohej" | "rezeda" | "csalan" | "gubacs";

export type Dye = {
  id: DyeId;
  /** Színnév, ahogy a boltban szerepel */
  name: string;
  /** A festőnövény (vagy a festetlen alapanyag) */
  plant: string;
  latin?: string;
  hex: string;
  story: string;
};

export const dyes: Record<DyeId, Dye> = {
  nyers: {
    id: "nyers",
    name: "Nyers",
    plant: "Festetlen len",
    hex: "#DDD5C7",
    story:
      "Semmit nem adunk hozzá: a len saját színe. Mosásról mosásra világosodik és puhul – ez a legkisebb lábnyomú színünk.",
  },
  csulleng: {
    id: "csulleng",
    name: "Csülleng-kék",
    plant: "Festő csülleng",
    latin: "Isatis tinctoria",
    hex: "#1E375A",
    story:
      "A kékfestők kékje. A csülleng leveléből erjesztett csávában a szövet zölden bukkan fel, és a levegőn kékül meg – minden merítés mélyebb árnyalat.",
  },
  buzer: {
    id: "buzer",
    name: "Buzérvörös",
    plant: "Festőbuzér",
    latin: "Rubia tinctorum",
    hex: "#A83F32",
    story:
      "A buzér gyökere adja a téglától a meggyig futó vöröseket. Lassú, langyos fürdőben festünk vele, hogy a szín meleg és mély maradjon.",
  },
  diohej: {
    id: "diohej",
    name: "Dióbarna",
    plant: "Zöld dióburok",
    latin: "Juglans regia",
    hex: "#684833",
    story:
      "Ősszel gyűjtött dióburokból főzzük. Pác nélkül is megköt a szálon, ezért ez az egyik legtisztább festési eljárásunk.",
  },
  rezeda: {
    id: "rezeda",
    name: "Rezedasárga",
    plant: "Festő rezeda",
    latin: "Reseda luteola",
    hex: "#E0BD6A",
    story:
      "Európa legrégebbi sárga festéke. Napos, de nem harsány: a lenen szalmasárgából aranyba hajlik.",
  },
  csalan: {
    id: "csalan",
    name: "Csalánzöld",
    plant: "Nagy csalán + rezeda",
    latin: "Urtica dioica",
    hex: "#79795F",
    story:
      "Csalánfőzet és egy kevés vas: fakó, mohás zöld, amilyet a kert végében találsz. Minden tétel egy árnyalatnyit más.",
  },
  gubacs: {
    id: "gubacs",
    name: "Gubacsfekete",
    plant: "Tölgygubacs + vas",
    latin: "Quercus",
    hex: "#2A2929",
    story:
      "A középkori tinták receptje szöveten: a gubacs csersava a vassal mély, lágy feketét ad, ami idővel grafitszürkébe érik.",
  },
};

export const dyeList: Dye[] = Object.values(dyes);
