import { Link, useParams } from 'react-router-dom'
import { getPlayer } from '../data/players.js'
import { awards } from '../data/awards.js'

// Distinctions du joueur déduites des données de récompenses (awards.js).
function getHonours(id) {
  const honours = []
  for (const a of awards) {
    if (a.goldenBall === id) honours.push(`Ballon d'Or ${a.year}`)
    if (a.topAssist && a.topAssist.players.includes(id)) {
      honours.push(`Meilleur passeur ${a.year} (${a.topAssist.count})`)
    }
  }
  return honours
}

export default function PlayerDetail() {
  const { id } = useParams()
  const player = getPlayer(id)

  if (!player) {
    return (
      <div className="page">
        <p className="empty">Joueur introuvable.</p>
        <Link className="btn" to="/recompenses">
          ← Retour aux récompenses
        </Link>
      </div>
    )
  }

  const honours = getHonours(id)

  return (
    <div className="page">
      <Link className="back-link" to="/recompenses">
        ← Récompenses par édition
      </Link>

      <div className="player-detail">
        <img className="player-detail__photo" src={player.photo} alt={player.name} />
        <div className="player-detail__body">
          <h1 className="detail-header__name">{player.name}</h1>
          <div className="detail-header__badges">
            <span className="badge badge--conf">{player.country}</span>
            {player.role && <span className="badge">{player.role}</span>}
          </div>

          {honours.length > 0 && (
            <ul className="player-detail__honours">
              {honours.map((h) => (
                <li key={h}>🏅 {h}</li>
              ))}
            </ul>
          )}

          <p className="detail-blurb">{player.bio}</p>

          {player.wiki && (
            <a className="btn" href={player.wiki} target="_blank" rel="noopener noreferrer">
              Lire sur Wikipédia →
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
