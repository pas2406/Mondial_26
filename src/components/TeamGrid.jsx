import { useMemo, useState } from 'react'
import { teams, CONFEDERATIONS, GROUPS } from '../data/teams.js'
import TeamCard from './TeamCard.jsx'

export default function TeamGrid() {
  const [query, setQuery] = useState('')
  const [conf, setConf] = useState('')
  const [group, setGroup] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return teams.filter((t) => {
      const matchQuery = q === '' || t.name.toLowerCase().includes(q)
      const matchConf = conf === '' || t.confederation === conf
      const matchGroup = group === '' || t.group === group
      return matchQuery && matchConf && matchGroup
    })
  }, [query, conf, group])

  const reset = () => {
    setQuery('')
    setConf('')
    setGroup('')
  }

  const hasFilters = query !== '' || conf !== '' || group !== ''

  return (
    <section>
      <div className="filters">
        <input
          type="search"
          className="filters__search"
          placeholder="Rechercher un pays…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Rechercher un pays"
        />

        <select
          className="filters__select"
          value={conf}
          onChange={(e) => setConf(e.target.value)}
          aria-label="Filtrer par confédération"
        >
          <option value="">Toutes confédérations</option>
          {CONFEDERATIONS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          className="filters__select"
          value={group}
          onChange={(e) => setGroup(e.target.value)}
          aria-label="Filtrer par groupe"
        >
          <option value="">Tous les groupes</option>
          {GROUPS.map((g) => (
            <option key={g} value={g}>
              Groupe {g}
            </option>
          ))}
        </select>

        {hasFilters && (
          <button className="filters__reset" onClick={reset} type="button">
            Réinitialiser
          </button>
        )}
      </div>

      <p className="results-count">
        {filtered.length} équipe{filtered.length > 1 ? 's' : ''} sur {teams.length}
      </p>

      {filtered.length === 0 ? (
        <p className="empty">Aucune équipe ne correspond à ces critères.</p>
      ) : (
        <div className="grid">
          {filtered.map((t) => (
            <TeamCard key={t.code} team={t} />
          ))}
        </div>
      )}
    </section>
  )
}
