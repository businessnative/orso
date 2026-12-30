/**
 * Márka- és boltadatok egy helyen.
 * FIGYELEM: a név, a cím, az elérhetőségek és a számok mintaadatok –
 * élesítés előtt cseréld a valós adatokra.
 */
export const site = {
  name: "ORSÓ",
  legalName: "Orsó Műhely Kft. (minta)",
  tagline: "Semmi sem vész kárba.",
  description:
    "Számozott, kis szériás zero waste darabok Budapestről: lenből, kenderből és selyemből, növényi festéssel, szabászati hulladék nélkül – élethosszig tartó javítással.",
  url: "https://orso.example",
  email: "hello@orso.example",
  phone: "+36 1 000 0000",
  address: {
    zip: "1088",
    city: "Budapest",
    street: "Minta utca 12.",
    note: "Műterem és szalon egy térben – a szabászasztal a próbafülke mellett áll.",
  },
  hours: [
    { days: "Kedd – péntek", time: "11:00 – 19:00" },
    { days: "Szombat", time: "10:00 – 15:00" },
    { days: "Vasárnap – hétfő", time: "bejelentkezéssel" },
  ],
  social: [
    { label: "Instagram", href: "#" },
    { label: "Pinterest", href: "#" },
    { label: "TikTok", href: "#" },
  ],
  freeShippingFrom: 60000,
} as const;

export const nav = [
  { href: "/bolt", label: "Kollekció" },
  { href: "/bemutatoterem", label: "Bemutatóterem" },
  { href: "/fenntarthatosag", label: "Fenntarthatóság" },
  { href: "/korforgas", label: "Javítás" },
  { href: "/rolunk", label: "Műterem" },
  { href: "/kapcsolat", label: "Kapcsolat" },
] as const;
