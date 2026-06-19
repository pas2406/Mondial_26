import { palmares, titlesCount, hostsCount, keyFacts } from '../data/palmares.js'
import Flag from '../components/Flag.jsx'

export default function Palmares() {
  return (
    <div className="page">
      <h1 className="page-title">Palmarès de la Coupe du Monde</h1>
      <p className="page-subtitle">
        Les 22 finales disputées de 1930 à 2022, en attendant la 23ᵉ édition en 2026.
      </p>

      <h2 className="section-title">À savoir sur la Coupe du Monde</h2>
      <div className="grid grid--compact">
        {keyFacts.map((f) => (
          <div key={f.label} className="record-card">
            <span className="record-card__label">{f.label}</span>
            <span className="record-card__value">{f.value}</span>
          </div>
        ))}
      </div>

      <h2 className="section-title">Titres par nation</h2>
      <div className="grid grid--compact">
        {titlesCount.map((t) => (
          <div key={t.code} className="title-card">
            <Flag code={t.code} name={t.country} width={80} />
            <div>
              <h3 className="title-card__country">{t.country}</h3>
              <p className="title-card__count">
                {t.titles} titre{t.titles > 1 ? 's' : ''}
              </p>
              <p className="title-card__years">{t.years}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-title">Pays organisateurs (éditions multiples)</h2>
      <div className="grid grid--compact">
        {hostsCount.map((h) => (
          <div key={h.code} className="title-card">
            <Flag code={h.code} name={h.country} width={80} />
            <div>
              <h3 className="title-card__country">{h.country}</h3>
              <p className="title-card__count">
                {h.times} fois hôte
              </p>
              <p className="title-card__years">{h.years}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-title">Toutes les finales</h2>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>Année</th>
              <th>Hôte</th>
              <th>Vainqueur</th>
              <th>Score</th>
              <th>Finaliste</th>
            </tr>
          </thead>
          <tbody>
            {palmares.map((f) => (
              <tr key={f.year}>
                <td className="table__year">{f.year}</td>
                <td>{f.host}</td>
                <td className="table__winner">
                  <Flag code={f.winnerCode} name={f.winner} width={40} />
                  <span>{f.winner}</span>
                </td>
                <td className="table__score">{f.score}</td>
                <td className="table__runner">
                  <Flag code={f.runnerUpCode} name={f.runnerUp} width={40} />
                  <span>{f.runnerUp}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
