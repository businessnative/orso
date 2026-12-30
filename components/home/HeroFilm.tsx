"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * Nyitókép: csendes, világos felvétel a műterem faláról – a függöny és a fény épp csak megmozdul.
 * A videó némán, végtelenítve fut; megállítható, és csökkentett mozgás mellett csak az állókép látszik.
 */
/** Álló elrendezés (kép fent, szöveg alatta): telefonon és álló tableten. Ugyanez a feltétel áll a brand.css-ben. */
const STACKED = "(max-width: 760px), (orientation: portrait) and (max-width: 1100px)";
const common = { alt: "", sizes: "100vw", fetchPriority: "high" } as const;
const {
  props: { srcSet: wide },
} = getImageProps({ ...common, src: "/editorial/nyitokep.webp", width: 2400, height: 1350 });
const {
  props: { srcSet: tall, ...still },
} = getImageProps({ ...common, src: "/editorial/nyitokep-mobil.webp", width: 1300, height: 1440 });

export function HeroFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);
  const [canPlay, setCanPlay] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const root = rootRef.current;
    if (!video || !root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;
    setCanPlay(true);
    video.src = window.matchMedia(STACKED).matches ? "/film/nyitokep-mobil.mp4" : "/film/nyitokep.mp4";
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    video.addEventListener("playing", onPlay);
    video.addEventListener("pause", onPause);
    video.play().catch(() => {});

    // csak akkor fusson, amikor látszik
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (video.dataset.user !== "paused") video.play().catch(() => {});
      } else video.pause();
    });
    io.observe(root);

    // finom mélység: a kép lassabban mozdul, mint az oldal
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
        root.style.setProperty("--p", y.toFixed(3));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      video.removeEventListener("playing", onPlay);
      video.removeEventListener("pause", onPause);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.dataset.user = "";
      video.play().catch(() => {});
    } else {
      video.dataset.user = "paused";
      video.pause();
    }
  };

  return (
    <section className="film" ref={rootRef} aria-labelledby="hero-cim">
      <div className="film__media" aria-hidden="true">
        <picture>
          <source media={STACKED} srcSet={tall} />
          <source srcSet={wide} />
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img {...still} className="film__still" />
        </picture>
        <video ref={videoRef} className="film__video" data-on={playing} muted loop playsInline preload="none" tabIndex={-1} />
      </div>
      <div className="film__shade" aria-hidden="true" />

      <div className="film__inner wrap">
        <p className="eyebrow film__in" style={{ ["--i" as string]: 0 }}>
          Zero waste atelier · Budapest
        </p>
        <h1 id="hero-cim" className="display film__title film__in" style={{ ["--i" as string]: 1 }}>
          Semmi sem <em>vész kárba.</em>
        </h1>
        <div className="film__row film__in" style={{ ["--i" as string]: 2 }}>
          <p className="film__lead">
            Számozott darabok lenből és kenderből – Budapesten szabva, varrva, növénnyel festve.
          </p>
          <div className="film__cta">
            <Link href="/bolt" className="btn btn--ink">
              A kollekció <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/rolunk" className="link">
              A műterem
            </Link>
          </div>
        </div>
      </div>

      <div className="film__foot wrap">
        <span className="film__scroll" aria-hidden="true">
          <i />
          Görgess
        </span>
        {canPlay && (
          <button type="button" className="film__toggle" onClick={toggle} aria-label={playing ? "A mozgókép megállítása" : "A mozgókép lejátszása"}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {playing ? <path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z" /> : <path d="M7 4.5v15l12.5-7.5z" />}
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}
