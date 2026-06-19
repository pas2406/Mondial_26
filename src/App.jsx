import { Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import TeamDetail from './pages/TeamDetail.jsx'
import Groups from './pages/Groups.jsx'
import Palmares from './pages/Palmares.jsx'
import Scorers from './pages/Scorers.jsx'
import Awards from './pages/Awards.jsx'
import PlayerDetail from './pages/PlayerDetail.jsx'

function NotFound() {
  return (
    <div className="page">
      <h1 className="page-title">404</h1>
      <p className="page-subtitle">Cette page n'existe pas.</p>
      <Link className="btn" to="/">
        Retour à l'accueil
      </Link>
    </div>
  )
}

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/equipe/:code" element={<TeamDetail />} />
          <Route path="/groupes" element={<Groups />} />
          <Route path="/palmares" element={<Palmares />} />
          <Route path="/buteurs" element={<Scorers />} />
          <Route path="/recompenses" element={<Awards />} />
          <Route path="/joueur/:id" element={<PlayerDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>
          <strong>Mondial 26</strong> — hub non officiel de la Coupe du Monde 2026.
        </p>
        <p className="footer__note">
          Drapeaux fournis par flagcdn.com. Groupes issus du tirage au sort final
          du 5 décembre 2025. Site non officiel à vocation informative.
        </p>
      </footer>
    </div>
  )
}
