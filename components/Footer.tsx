import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Newsletter } from "./Newsletter";
import { Wordmark } from "./Logo";

const info = [
  { href: "/informaciok/szallitas", label: "Szállítás és visszaküldés" },
  { href: "/informaciok/aszf", label: "ÁSZF" },
  { href: "/informaciok/adatkezeles", label: "Adatkezelés" },
  { href: "/informaciok/merettablazat", label: "Mérettáblázat" },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top wrap">
        <div className="footer__news">
          <p className="eyebrow eyebrow--light">Műteremnapló</p>
          <h2 className="footer__title">
            Havonta egy levél. <em>Semmi spam, semmi sürgetés.</em>
          </h2>
          <Newsletter />
        </div>
        <div className="footer__cols">
          <div>
            <h3 className="footer__head">Kollekció</h3>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="footer__head">Tudnivalók</h3>
            <ul>
              {info.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="footer__head">Műterem</h3>
            <address>
              {site.address.zip} {site.address.city}
              <br />
              {site.address.street}
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </address>
            <ul className="footer__social">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="footer__mark wrap" aria-hidden="true">
        <Wordmark />
      </div>
      <div className="footer__base wrap">
        <p>© {new Date().getFullYear()} {site.legalName}</p>
        <p>Budapesten szabva, varrva, festve.</p>
      </div>
    </footer>
  );
}
