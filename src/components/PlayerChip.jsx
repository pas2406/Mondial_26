import { Link } from 'react-router-dom'
import { getPlayer } from '../data/players.js'

// Pastille cliquable : photo + nom du joueur, menant à sa fiche.
export default function PlayerChip({ id, sub }) {
  const p = getPlayer(id)
  if (!p) return null
  return (
    <Link to={`/joueur/${p.id}`} className="player-chip">
      <img className="player-chip__photo" src={p.photo} alt={p.name} loading="lazy" />
      <span className="player-chip__text">
        <span className="player-chip__name">{p.name}</span>
        <span className="player-chip__sub">{sub || p.country}</span>
      </span>
    </Link>
  )
}
