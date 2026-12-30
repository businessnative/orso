"use client";

import { useEffect } from "react";

/**
 * Apró, visszafogott mozdulatok az egész oldalon – egyetlen, delegált eseménykezelővel:
 *  - a gombok enyhén „odahúznak" az egér felé (mágneses hatás),
 *  - a termékkártyák pár fokot dőlnek, ahogy fölöttük jársz,
 *  - a fejléc alján hajszálvékony csík jelzi, hol tartasz az oldalon.
 * Érintőképernyőn és csökkentett mozgás mellett kikapcsol.
 */
export function MicroInteractions() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty("--scroll", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    if (!fine || reduce) {
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    }

    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;
    const release = (el: HTMLElement | null, props: string[]) => el && props.forEach((p) => el.style.removeProperty(p));

    const onMove = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest) return;

      const btn = target.closest<HTMLElement>(".btn, .looks__plus, .tryon__arrow, .qadd__toggle");
      if (btn !== magnet) {
        release(magnet, ["--mx", "--my"]);
        magnet = btn;
      }
      if (btn) {
        const r = btn.getBoundingClientRect();
        const pull = btn.classList.contains("btn--full") ? 0.04 : 0.16;
        btn.style.setProperty("--mx", `${((e.clientX - (r.left + r.width / 2)) * pull).toFixed(2)}px`);
        btn.style.setProperty("--my", `${((e.clientY - (r.top + r.height / 2)) * pull * 1.4).toFixed(2)}px`);
      }

      const card = target.closest<HTMLElement>(".pcard__media, .campaign__item");
      if (card !== tilt) {
        release(tilt, ["--rx", "--ry", "--px", "--py"]);
        tilt = card;
      }
      if (card) {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", `${(x * 5).toFixed(2)}deg`);
        card.style.setProperty("--rx", `${(-y * 4).toFixed(2)}deg`);
        card.style.setProperty("--px", `${(x * -10).toFixed(1)}px`);
        card.style.setProperty("--py", `${(y * -10).toFixed(1)}px`);
      }
    };
    const onLeave = () => {
      release(magnet, ["--mx", "--my"]);
      release(tilt, ["--rx", "--ry", "--px", "--py"]);
      magnet = tilt = null;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
