/** Közös SVG-szűrők: egyszer kerülnek a dokumentumba, minden rajz ezekre hivatkozik. */
export function SvgDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        {/* lenvászon-textúra: vetülék + láncfonal zajból */}
        <filter id="o-linen" x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.62" numOctaves="2" seed="4" result="weft" />
          <feTurbulence type="fractalNoise" baseFrequency="0.62 0.018" numOctaves="2" seed="11" result="warp" />
          <feComposite in="weft" in2="warp" operator="arithmetic" k1="0" k2="0.5" k3="0.5" k4="0" result="mixn" />
          <feColorMatrix
            in="mixn"
            type="matrix"
            values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0 1"
            result="grey"
          />
          <feComposite in="SourceGraphic" in2="grey" operator="arithmetic" k1="0" k2="1" k3="0.34" k4="-0.17" result="tex" />
          <feComposite in="tex" in2="SourceAlpha" operator="in" />
        </filter>
        <pattern id="o-weave" width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 .75H3M0 2.25H3" stroke="#fff" strokeOpacity=".05" strokeWidth=".45" />
          <path d="M.75 0V3M2.25 0V3" stroke="#000" strokeOpacity=".09" strokeWidth=".45" />
        </pattern>
      </defs>
    </svg>
  );
}
