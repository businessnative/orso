import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kapcsolat",
  description: "Műterem és szalon Budapesten – cím, nyitvatartás, elérhetőségek.",
};

export default function Page() {
  return (
    <div className="wrap contact">
      <header className="page-head">
        <p className="eyebrow">Kapcsolat</p>
        <h1 className="h1">
          Írj, hívj, <em>vagy gyere be.</em>
        </h1>
        <p className="lead">Egy-két munkanapon belül válaszolunk – ha épp festünk, kicsit később. A műteremben felpróbálhatsz mindent, a méretre igazítást helyben megbeszéljük.</p>
      </header>

      <div className="contact__grid">
        <div className="contact__info">
          <div>
            <p className="mono">Műterem és szalon</p>
            <address>
              {site.address.zip} {site.address.city},<br />
              {site.address.street}
            </address>
          </div>
          <div>
            <p className="mono">Nyitvatartás</p>
            <dl className="facts">
              {site.hours.map((h) => (
                <div key={h.days}>
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <p className="mono">Elérhetőség</p>
            <p>
              <a className="link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
            <p>
              <a className="link" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                {site.phone}
              </a>
            </p>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
