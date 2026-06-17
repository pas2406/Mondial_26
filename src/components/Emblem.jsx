// Emblème "26" original — hommage à l'identité multicolore de la Coupe du Monde
// 2026 (USA · Canada · Mexique). Ce n'est PAS une reproduction du logo FIFA déposé,
// mais une création inspirée de la palette officielle vibrante.

export default function Emblem({ size = 40 }) {
  const id = 'emblem26' // gradient id stable
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Emblème Mondial 26"
      className="emblem"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00b894" />
          <stop offset="33%" stopColor="#0984e3" />
          <stop offset="66%" stopColor="#e84118" />
          <stop offset="100%" stopColor="#fbc531" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#0b1020" stroke={`url(#${id})`} strokeWidth="2.5" />
      <text
        x="32"
        y="45"
        fontFamily="'Segoe UI', Arial, sans-serif"
        fontSize="34"
        fontWeight="800"
        textAnchor="middle"
        fill={`url(#${id})`}
      >
        26
      </text>
    </svg>
  )
}
