import TeamGrid from '../components/TeamGrid.jsx'

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <p className="hero__kicker">USA · Canada · Mexique — Été 2026</p>
        <h1 className="hero__title">
          Le hub de la <span className="grad-text">Coupe du Monde 2026</span>
        </h1>
        <p className="hero__lead">
          48 nations, 12 groupes, une première édition à trois pays hôtes. Explorez les
          équipes qualifiées, les groupes, le palmarès et les légendes du tournoi.
        </p>
      </section>

      <h2 className="section-title">Les 48 équipes qualifiées</h2>
      <TeamGrid />
    </div>
  )
}
