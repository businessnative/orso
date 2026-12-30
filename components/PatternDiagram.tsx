import { patterns } from "@/lib/patterns";
import type { GarmentType } from "@/lib/products";
import type { DyeId } from "@/lib/dyes";
import { dyes } from "@/lib/dyes";
import { luminance, mix } from "@/lib/color";

/** Terítékrajz: hogyan fér el minden szabásdarab a szöveten, hulladék nélkül. */
export function PatternDiagram({ type, color, className, labels = true }: { type: GarmentType; color: DyeId; className?: string; labels?: boolean }) {
  const pattern = patterns[type];
  const hex = dyes[color].hex;
  const dark = luminance(hex) < 0.2;
  const line = dark ? "#FFFFFF" : "#0F0F0F";
  const pad = 16;
  const fs = Math.max(4.4, Math.min(pattern.w, pattern.h) * 0.045);
  return (
    <svg
      viewBox={`${-pad} ${-pad} ${pattern.w + pad * 2} ${pattern.h + pad * 2 + 4}`}
      className={`pattern ${className ?? ""}`}
      role="img"
      aria-label={`Terítékrajz: ${pattern.note}. Szabászati hulladék: 0%.`}
    >
      <rect x="0" y="0" width={pattern.w} height={pattern.h} fill={hex} filter="url(#o-linen)" />
      {pattern.pieces.map((pc, i) => (
        <g key={i}>
          <rect
            x={pc.x}
            y={pc.y}
            width={pc.w}
            height={pc.h}
            fill={i % 2 ? mix(hex, dark ? "#ffffff" : "#000000", 0.05) : "transparent"}
            stroke={line}
            strokeWidth=".55"
            strokeDasharray="2.2 1.6"
            strokeOpacity=".8"
          />
          {labels && pc.label && pc.w >= 18 && pc.h >= 8 && (
            <text
              x={pc.x + pc.w / 2}
              y={pc.y + pc.h / 2 + fs * 0.35}
              textAnchor="middle"
              fontSize={fs}
              fill={line}
              fillOpacity=".85"
              fontFamily="var(--font-mono), monospace"
              letterSpacing=".06em"
            >
              {pc.label.toUpperCase()}
            </text>
          )}
        </g>
      ))}
      {/* méretvonalak */}
      <g stroke="currentColor" strokeWidth=".4" fill="none" opacity=".7">
        <path d={`M0 ${-7}H${pattern.w}M0 ${-10}V${-4}M${pattern.w} ${-10}V${-4}`} />
        <path d={`M${-7} 0V${pattern.h}M${-10} 0H${-4}M${-10} ${pattern.h}H${-4}`} />
      </g>
      <text x={pattern.w / 2} y={-9.5} textAnchor="middle" fontSize="4.6" fill="currentColor" fontFamily="var(--font-mono), monospace">
        {pattern.w} cm
      </text>
      <text
        x={-9.5}
        y={pattern.h / 2}
        textAnchor="middle"
        fontSize="4.6"
        fill="currentColor"
        fontFamily="var(--font-mono), monospace"
        transform={`rotate(-90 ${-9.5} ${pattern.h / 2})`}
      >
        {pattern.h} cm
      </text>
    </svg>
  );
}
