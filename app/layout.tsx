import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Hanken_Grotesk } from "next/font/google";
import { site } from "@/lib/site";
import { SvgDefs } from "@/components/SvgDefs";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { MicroInteractions } from "@/components/MicroInteractions";
import "@/styles/globals.css";
import "@/styles/chrome.css";
import "@/styles/home.css";
import "@/styles/shop.css";
import "@/styles/pages.css";
import "@/styles/refine.css";
import "@/styles/brand.css";

const display = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const sans = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — zero waste divat Budapestről`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    locale: "hu_HU",
    type: "website",
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* a belépő animációk csak akkor rejtik el a tartalmat, ha a JavaScript tényleg fut */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="skip-link" href="#tartalom">
          Ugrás a tartalomra
        </a>
        <SvgDefs />
        <CartProvider>
          <Header />
          <main id="tartalom">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
        <MicroInteractions />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
