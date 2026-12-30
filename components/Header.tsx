"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { formatPrice } from "@/lib/format";
import { useCart } from "./CartProvider";
import { Wordmark } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const { count, setOpen, ready } = useCart();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setMenu(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("is-locked", menu);
    return () => document.documentElement.classList.remove("is-locked");
  }, [menu]);

  return (
    <>
      <div className="announce">
        <p>
          Díjmentes szállítás {formatPrice(site.freeShippingFrom)} felett
          <span className="announce__more">
            <span aria-hidden="true">·</span> Élethosszig javítjuk <span aria-hidden="true">·</span> Méretre igazítjuk
          </span>
        </p>
      </div>
      <header className={`header${scrolled ? " is-scrolled" : ""}${menu ? " is-open" : ""}${pathname === "/" && !scrolled && !menu ? " header--over" : ""}`}>
        <div className="header__bar">
          <Link href="/" className="header__logo" aria-label={`${site.name} – főoldal`}>
            <Wordmark />
          </Link>
          <nav className="header__nav" aria-label="Fő navigáció">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="header__link"
                aria-current={pathname.startsWith(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header__actions">
            <button type="button" className="header__cart" onClick={() => setOpen(true)} aria-label={`Kosár megnyitása, ${count} termék`}>
              Kosár
              <span className="header__count" key={ready ? count : "x"} data-empty={!ready || count === 0} data-bump={ready && count > 0}>
                {ready ? count : 0}
              </span>
            </button>
            <button
              type="button"
              className="header__burger"
              aria-expanded={menu}
              aria-controls="mobil-menu"
              onClick={() => setMenu((v) => !v)}
            >
              <span className="sr-only">{menu ? "Menü bezárása" : "Menü megnyitása"}</span>
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
        <span className="header__progress" aria-hidden="true" />
        <div className="mobile-menu" id="mobil-menu" hidden={!menu}>
          <nav aria-label="Mobil navigáció">
            {nav.map((item, i) => (
              <Link key={item.href} href={item.href} className="mobile-menu__link" style={{ ["--i" as string]: i }}>
                <span>0{i + 1}</span>
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="mobile-menu__foot">
            {site.address.city}, {site.address.street} · {site.email}
          </p>
        </div>
      </header>
    </>
  );
}
