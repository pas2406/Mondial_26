import { Link, useParams } from 'react-router-dom'
import { getTeamByCode, getGroupOpponents, teamMeta } from '../data/teams.js'
import Flag from '../components/Flag.jsx'

export default function TeamDetail() {
  const { code } = useParams()
  const team = getTeamByCode(code)

  if (!team) {
    return (
      <div className="page">
        <p className="empty">Équipe introuvable.</p>
        <Link className="btn" to="/">
          ← Retour aux équipes
        </Link>
      </div>
    )
  }

  const opponents = getGroupOpponents(code)
  const meta = teamMeta[code] || {
    participations: '—',
    best: '—',
    blurb: 'Informations à venir.',
  }

  return (
    <div className="page">
      <Link className="back-link" to="/">
        ← Toutes les équipes
      </Link>

      <header className="detail-header">
        <Flag code={team.code} name={team.name} width={160} className="flag--large" />
        <div>
          <h1 className="detail-header__name">{team.name}</h1>
          <div className="detail-header__badges">
            <span className="badge badge--group">Groupe {team.group}</span>
            <span className="badge badge--conf">{team.confederation}</span>
          </div>
        </div>
      </header>

      <p className="detail-blurb">{meta.blurb}</p>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-card__label">Participations</span>
          <span className="stat-card__value">{meta.participations}</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__label">Meilleur résultat</span>
          <span className="stat-card__value stat-card__value--sm">{meta.best}</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__label">Confédération</span>
          <span className="stat-card__value">{team.confederation}</span>
        </div>
      </div>

      <h2 className="section-title">Adversaires du groupe {team.group}</h2>
      <div className="grid grid--compact">
        {opponents.map((o) => (
          <Link key={o.code} to={`/equipe/${o.code}`} className="team-card">
            <div className="team-card__flag">
              <Flag code={o.code} name={o.name} width={80} />
            </div>
            <div className="team-card__body">
              <h3 className="team-card__name">{o.name}</h3>
              <span className="badge badge--conf">{o.confederation}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
