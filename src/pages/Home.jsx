import TeamGrid from '../components/TeamGrid.jsx'

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div className="flag-stripe" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <p className="hero__kicker">USA · Canada · Mexique — Été 2026</p>
        <h1 className="hero__title">
          Le hub de la <span className="grad-text">Coupe du Monde 2026</span>
        </h1>
        <p className="hero__lead">
          48 nations, 12 groupes, une première édition à trois pays hôtes. Tirage au sort
          final effectué le 5 décembre 2025 : explorez les équipes qualifiées, les
          groupes réels, le palmarès complet et les légendes du tournoi.
        </p>
      </section>

      <h2 className="section-title">Les 48 équipes qualifiées</h2>
      <TeamGrid />
    </div>
  )
}
