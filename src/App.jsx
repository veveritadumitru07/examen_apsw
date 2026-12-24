import React, { useEffect, useState } from 'react'
import { Link, NavLink, Routes, Route } from 'react-router-dom'
import { Landmark } from 'lucide-react'
import Catalog from './Catalog'
import Details from './Details'
import Favorites from './Favorites'
import { services } from './services'

const STORAGE_KEY = 'civic-favorite'

// Citește lista salvată și păstrează doar id-urile care există, o singură dată
function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return services.map(item => item.id).filter(id => saved.includes(id))
  } catch {
    return []
  }
}

function Guide() {
  return <>
    <h1>Ghid de utilizare</h1>
    <ol>
      <li>Caută un serviciu după titlu sau alege o categorie.</li>
      <li>Deschide fișa serviciului pentru a verifica taxa, termenul și actele necesare.</li>
      <li>Revino la catalog pentru a consulta alt serviciu.</li>
    </ol>
    <Link to="/">Vezi serviciile</Link>
  </>
}

export default function App() {
  const [favorites, setFavorites] = useState(loadFavorites)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  function toggleFavorite(id) {
    setFavorites(current => current.includes(id)
      ? current.filter(item => item !== id)
      : [...current, id])
  }

  return <>
    <header>
      <div className="wrap bar">
        <Link className="brand" to="/"><Landmark size={32}/>Civic</Link>
        <nav>
          <NavLink to="/" end>Servicii</NavLink>
          <NavLink to="/ghid">Ghid</NavLink>
          <NavLink to="/favorite">Favorite ({favorites.length})</NavLink>
        </nav>
      </div>
    </header>
    <main className="wrap">
      <Routes>
        <Route path="/" element={<Catalog favorites={favorites} onToggle={toggleFavorite} />} />
        <Route path="/favorite" element={<Favorites favorites={favorites} onToggle={toggleFavorite} />} />
        <Route path="/ghid" element={<Guide />} />
        <Route path="/servicii/:id" element={<Details />} />
        <Route path="*" element={<><h1>Pagină inexistentă</h1><Link to="/">Înapoi la servicii</Link></>} />
      </Routes>
    </main>
    <footer className="wrap">Civic • Portal guvernamental fictiv pentru exerciții didactice. Toate datele sunt simulate.</footer>
  </>
}