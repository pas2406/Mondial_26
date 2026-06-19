import { awards } from '../data/awards.js'
import { getPlayer } from '../data/players.js'
import PlayerChip from '../components/PlayerChip.jsx'

function TopAssist({ topAssist }) {
  if (!topAssist) {
    return <p className="award-empty">Non comptabilisé officiellement avant 2006.</p>
  }
  const valid = topAssist.players.filter((id) => getPlayer(id))
  return (
    <div className="award-assist">
      <p className="award-assist__count">
        {topAssist.count} passe{topAssist.count > 1 ? 's' : ''} décisive{topAssist.count > 1 ? 's' : ''}
        {valid.length > 1 ? ' · à égalité' : ''}
      </p>
      {valid.length > 0 ? (
        <div className="player-chips">
          {valid.map((id) => (
            <PlayerChip key={id} id={id} />
          ))}
        </div>
      ) : (
        <p className="award-empty">{topAssist.note || 'Aucun leader détaché.'}</p>
      )}
    </div>
  )
}

export default function Awards() {
  return (
    <div className="page">
      <h1 className="page-title">Meilleurs joueurs &amp; passeurs par édition</h1>
      <p className="page-subtitle">
        Le Ballon d'Or adidas (meilleur joueur du tournoi, officiel depuis 1982) et le
        meilleur pourvoyeur de passes décisives de chaque édition. Cliquez sur un joueur
        pour voir sa photo et sa biographie.
      </p>

      <div className="awards">
        {[...awards].reverse().map((a) => (
          <div key={a.year} className="award-card">
            <div className="award-card__header">
              <span className="award-card__year">{a.year}</span>
              <span className="award-card__host">{a.host}</span>
            </div>

            <div className="award-card__section">
              <h3 className="award-card__label">⚽ Meilleur joueur — Ballon d'Or</h3>
              <PlayerChip id={a.goldenBall} sub={getPlayer(a.goldenBall)?.country} />
            </div>

            <div className="award-card__section">
              <h3 className="award-card__label">🎯 Meilleur passeur</h3>
              <TopAssist topAssist={a.topAssist} />
            </div>
          </div>
        ))}
      </div>

      <p className="award-note">
        Sources : FIFA (Ballon d'Or) et besoccer.com (passes décisives par édition).
        La FIFA ne décerne pas de récompense officielle du meilleur passeur ; les
        décomptes varient selon les fournisseurs et ne sont fiables qu'à partir de 2006.
      </p>
    </div>
  )
}
