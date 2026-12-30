import type { GarmentType } from "./products";

export type PatternPiece = { x: number; y: number; w: number; h: number; label?: string };
export type Pattern = {
  /** szövetszélesség és -hossz centiméterben */
  w: number;
  h: number;
  note: string;
  pieces: PatternPiece[];
};

const p = (x: number, y: number, w: number, h: number, label?: string): PatternPiece => ({ x, y, w, h, label });

/**
 * Terítékrajzok ruhatípusonként: minden darab téglalap, és hézag nélkül
 * kitölti a szövetet. (Szemléltető, arányos vázlatok.)
 */
export const patterns: Record<GarmentType, Pattern> = {
  coat: {
    w: 150,
    h: 140,
    note: "14 darab egyetlen 150 × 140 cm-es szövetből",
    pieces: [
      p(0, 0, 60, 100, "Háta"),
      p(60, 0, 30, 100, "Eleje"),
      p(90, 0, 30, 100, "Eleje"),
      p(120, 0, 10, 100, "Gallér"),
      p(130, 0, 10, 100, "Öv"),
      p(140, 0, 10, 40),
      p(140, 40, 10, 40),
      p(140, 80, 10, 20),
      p(0, 100, 45, 40, "Ujja"),
      p(45, 100, 45, 40, "Ujja"),
      p(90, 100, 20, 20, "Zseb"),
      p(90, 120, 20, 20, "Zseb"),
      p(110, 100, 20, 40),
      p(130, 100, 20, 40),
    ],
  },
  shirt: {
    w: 150,
    h: 80,
    note: "8 darab egyetlen 150 × 80 cm-es szövetből",
    pieces: [
      p(0, 0, 56, 80, "Háta"),
      p(56, 0, 28, 80, "Eleje"),
      p(84, 0, 28, 80, "Eleje"),
      p(112, 0, 38, 30, "Ujja"),
      p(112, 30, 38, 30, "Ujja"),
      p(112, 60, 38, 8, "Gallér"),
      p(112, 68, 38, 6),
      p(112, 74, 38, 6),
    ],
  },
  tee: {
    w: 160,
    h: 70,
    note: "6 darab egyetlen 160 × 70 cm-es jersey-ből",
    pieces: [
      p(0, 0, 55, 70, "Háta"),
      p(55, 0, 55, 70, "Eleje"),
      p(110, 0, 30, 30, "Ujja"),
      p(110, 30, 30, 30, "Ujja"),
      p(110, 60, 30, 10),
      p(140, 0, 20, 70, "Hajgumi"),
    ],
  },
  trousers: {
    w: 150,
    h: 110,
    note: "10 darab egyetlen 150 × 110 cm-es szövetből",
    pieces: [
      p(0, 0, 34, 100, "Szár"),
      p(34, 0, 34, 100, "Szár"),
      p(68, 0, 34, 100, "Szár"),
      p(102, 0, 34, 100, "Szár"),
      p(136, 0, 14, 25),
      p(136, 25, 14, 25),
      p(136, 50, 14, 25),
      p(136, 75, 14, 25),
      p(0, 100, 100, 10, "Derékpánt"),
      p(100, 100, 50, 10),
    ],
  },
  shorts: {
    w: 150,
    h: 60,
    note: "9 darab egyetlen 150 × 60 cm-es szövetből",
    pieces: [
      p(0, 0, 34, 50, "Szár"),
      p(34, 0, 34, 50, "Szár"),
      p(68, 0, 34, 50, "Szár"),
      p(102, 0, 34, 50, "Szár"),
      p(136, 0, 14, 25),
      p(136, 25, 14, 25),
      p(0, 50, 100, 10, "Derékpánt"),
      p(100, 50, 25, 10),
      p(125, 50, 25, 10),
    ],
  },
  dress: {
    w: 150,
    h: 130,
    note: "7 darab egyetlen 150 × 130 cm-es szövetből",
    pieces: [
      p(0, 0, 60, 120, "Eleje"),
      p(60, 0, 60, 120, "Háta"),
      p(120, 0, 30, 35, "Ujja"),
      p(120, 35, 30, 35, "Ujja"),
      p(120, 70, 30, 25, "Zseb"),
      p(120, 95, 30, 25, "Zseb"),
      p(0, 120, 150, 10, "Megkötő"),
    ],
  },
  skirt: {
    w: 150,
    h: 90,
    note: "4 darab egyetlen 150 × 90 cm-es szövetből",
    pieces: [
      p(0, 0, 75, 80, "Lap"),
      p(75, 0, 75, 80, "Lap"),
      p(0, 80, 90, 10, "Derékpánt"),
      p(90, 80, 60, 10, "Megkötő"),
    ],
  },
  vest: {
    w: 150,
    h: 70,
    note: "8 darab egyetlen 150 × 70 cm-es szövetből",
    pieces: [
      p(0, 0, 60, 70, "Háta"),
      p(60, 0, 30, 70, "Eleje"),
      p(90, 0, 30, 70, "Eleje"),
      p(120, 0, 30, 20, "Zseb"),
      p(120, 20, 30, 20, "Zseb"),
      p(120, 40, 30, 10),
      p(120, 50, 30, 10),
      p(120, 60, 30, 10),
    ],
  },
  apron: {
    w: 100,
    h: 110,
    note: "7 darab egyetlen 100 × 110 cm-es szövetből",
    pieces: [
      p(0, 0, 70, 80, "Szoknyarész"),
      p(70, 0, 30, 30, "Mellrész"),
      p(70, 30, 30, 25, "Zseb"),
      p(70, 55, 30, 25, "Zseb"),
      p(0, 80, 100, 10, "Pánt"),
      p(0, 90, 100, 10, "Pánt"),
      p(0, 100, 100, 10, "Megkötő"),
    ],
  },
  tote: {
    w: 50,
    h: 80,
    note: "Más ruhák szabásából megmaradt csíkokból",
    pieces: [p(0, 0, 40, 40, "Test"), p(0, 40, 40, 40, "Test"), p(40, 0, 5, 80), p(45, 0, 5, 80)],
  },
  scarf: {
    w: 60,
    h: 180,
    note: "Egyetlen darab, a szövet teljes szélességében",
    pieces: [p(0, 0, 60, 180, "Sál")],
  },
  scrunchie: {
    w: 60,
    h: 12,
    note: "Egy 12 × 60 cm-es maradék csík – a pólók szabásából",
    pieces: [p(0, 0, 60, 12, "Csík")],
  },
};
