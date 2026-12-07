// The half-visible coral and white lifebuoy with its rope, drawn at 620 x 620.
// Coral bands sit at 12, 3, 6 and 9 o'clock; the white bands at the diagonals.

const C = 310; // centre
const R_MID = 220.5; // middle of the tube
const TUBE = 139; // tube width (outer 290, inner 151)
const CIRC = 2 * Math.PI * R_MID;
const WHITE = (30 / 360) * CIRC;

export function Lifebuoy() {
  return (
    <svg viewBox="0 0 620 620" className="h-full w-full overflow-visible" aria-hidden focusable="false">
      <defs>
        <radialGradient id="lb-shade" cx={C} cy={C} r="296" gradientUnits="userSpaceOnUse">
          <stop offset="0.5" stopColor="#000" stopOpacity="0.28" />
          <stop offset="0.6" stopColor="#000" stopOpacity="0.04" />
          <stop offset="0.75" stopColor="#000" stopOpacity="0" />
          <stop offset="0.9" stopColor="#000" stopOpacity="0.06" />
          <stop offset="0.98" stopColor="#000" stopOpacity="0.3" />
        </radialGradient>
        <linearGradient id="lb-shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* rope */}
      <circle cx={C} cy={C} r="304" fill="none" stroke="#b98a5e" strokeWidth="7" />
      <circle cx={C} cy={C} r="304" fill="none" stroke="#e4c39b" strokeWidth="4" strokeDasharray="5 4" />

      {/* tube: coral all round, then the four white bands */}
      <circle cx={C} cy={C} r={R_MID} fill="none" stroke="#f45b5b" strokeWidth={TUBE} />
      <circle
        cx={C}
        cy={C}
        r={R_MID}
        fill="none"
        stroke="#f7f4f2"
        strokeWidth={TUBE}
        strokeDasharray={`${WHITE} ${CIRC / 4 - WHITE}`}
        strokeDashoffset={-(30 / 360) * CIRC}
      />
      {/* roundness: darker at the inner and outer edges, a soft shine top left */}
      <circle cx={C} cy={C} r={R_MID} fill="none" stroke="url(#lb-shade)" strokeWidth={TUBE} />
      <circle cx={C} cy={C} r={R_MID + 18} fill="none" stroke="url(#lb-shine)" strokeWidth="38" opacity="0.7" />

      {/* rope bindings at 12, 3 and 6 o'clock */}
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`rotate(${a} ${C} ${C})`}>
          <rect x={C - 11} y={C - 308} width="22" height="44" rx="5" fill="#e34848" />
          <rect x={C - 11} y={C - 308} width="22" height="10" rx="4" fill="#ff7b72" />
        </g>
      ))}
    </svg>
  );
}
