import { scorers, records } from '../data/scorers.js'
import Flag from '../components/Flag.jsx'

export default function Scorers() {
  return (
    <div className="page">
      <h1 className="page-title">Meilleurs buteurs de l'histoire</h1>
      <p className="page-subtitle">
        Le classement des plus grands artilleurs toutes éditions de la Coupe du Monde
        confondues.
      </p>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Joueur</th>
              <th>Sélection</th>
              <th>Buts</th>
              <th>Période</th>
            </tr>
          </thead>
          <tbody>
            {scorers.map((s, i) => (
              <tr key={`${s.name}-${i}`}>
                <td className="table__year">{s.rank}</td>
                <td className="table__winner">
                  <strong>{s.name}</strong>
                </td>
                <td className="table__runner">
                  <Flag code={s.code} name={s.country} width={40} />
                  <span>{s.country}</span>
                </td>
                <td className="table__goals">{s.goals}</td>
                <td>{s.period}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="section-title">Records marquants</h2>
      <div className="grid grid--compact">
        {records.map((r) => (
          <div key={r.label} className="record-card">
            <span className="record-card__label">{r.label}</span>
            <span className="record-card__value">{r.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
