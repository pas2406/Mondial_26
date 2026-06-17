import { Link } from 'react-router-dom'
import Flag from './Flag.jsx'

export default function TeamCard({ team }) {
  return (
    <Link to={`/equipe/${team.code}`} className="team-card">
      <div className="team-card__flag">
        <Flag code={team.code} name={team.name} width={80} />
      </div>
      <div className="team-card__body">
        <h3 className="team-card__name">{team.name}</h3>
        <div className="team-card__meta">
          <span className="badge badge--group">Groupe {team.group}</span>
          <span className="badge badge--conf">{team.confederation}</span>
        </div>
      </div>
    </Link>
  )
}
