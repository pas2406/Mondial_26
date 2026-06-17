// Drapeau officiel servi par flagcdn.com
// width : 80 (grille) ou 160 (fiche détail)
export default function Flag({ code, name, width = 80, className = '' }) {
  return (
    <img
      className={`flag ${className}`}
      src={`https://flagcdn.com/w${width}/${code}.png`}
      srcSet={`https://flagcdn.com/w${width * 2}/${code}.png 2x`}
      width={width}
      height={Math.round((width * 2) / 3)}
      alt={`Drapeau ${name}`}
      loading="lazy"
    />
  )
}
