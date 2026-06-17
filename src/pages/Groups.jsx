import { Link } from 'react-router-dom'
import { teams, GROUPS } from '../data/teams.js'
import Flag from '../components/Flag.jsx'

export default function Groups() {
  return (
    <div className="page">
      <h1 className="page-title">Les 12 groupes</h1>
      <p className="page-subtitle">
        48 équipes réparties en 12 groupes de 4. Les meilleurs accèdent à la phase à
        élimination directe.
      </p>

      <div className="groups">
        {GROUPS.map((g) => {
          const members = teams.filter((t) => t.group === g)
          return (
            <div key={g} className="group-card">
              <div className="group-card__header">
                <span className="group-card__letter">{g}</span>
                <h2>Groupe {g}</h2>
              </div>
              <ul className="group-card__list">
                {members.map((t) => (
                  <li key={t.code}>
                    <Link to={`/equipe/${t.code}`} className="group-row">
                      <Flag code={t.code} name={t.name} width={40} />
                      <span className="group-row__name">{t.name}</span>
                      <span className="group-row__conf">{t.confederation}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}
