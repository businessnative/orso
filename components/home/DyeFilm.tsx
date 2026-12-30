"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Festőkád-film: a csávából kiemelt vászon – némán, végtelenítve, csak amíg látszik. */
export function DyeFilm() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!video.src) video.src = "/film/vat.mp4";
          video.play().catch(() => {});
        } else video.pause();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <div className="dyefilm" aria-hidden="true">
      <Image src="/editorial/dye-vat.webp" alt="" fill sizes="100vw" className="dyefilm__still" />
      <video ref={ref} className="dyefilm__video" muted loop playsInline preload="none" tabIndex={-1} onPlaying={(e) => e.currentTarget.setAttribute("data-on", "true")} />
    </div>
  );
}
