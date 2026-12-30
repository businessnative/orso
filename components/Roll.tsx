"use client";

import { useEffect, useRef, useState } from "react";

/** Gördülő felirat: a régi szöveg felfelé kigördül, az új alulról érkezik. */
export function Roll({ text, className }: { text: string; className?: string }) {
  const [prev, setPrev] = useState<string | null>(null);
  const last = useRef(text);

  useEffect(() => {
    if (last.current === text) return;
    setPrev(last.current);
    last.current = text;
    const id = window.setTimeout(() => setPrev(null), 640);
    return () => window.clearTimeout(id);
  }, [text]);

  return (
    <span className={`roll ${className ?? ""}`}>
      <span key={text} className={prev !== null ? "roll__in" : undefined}>
        {text}
      </span>
      {prev !== null && (
        <span key={`out-${prev}`} className="roll__out" aria-hidden="true">
          {prev}
        </span>
      )}
    </span>
  );
}
