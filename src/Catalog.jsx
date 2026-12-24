import React, { useState } from 'react'
import { Search, RotateCcw } from 'lucide-react'
import { services } from './services'
import ServiceCard from './ServiceCard'

const categories = [...new Set(services.map(item => item.category))]

export default function Catalog({ favorites, onToggle }) { 
   const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const filtered = services.filter(item =>
    item.title.toLowerCase().includes(query.trim().toLowerCase()) &&
    (!category || category === item.category)
  )

  function reset() {
    setQuery('')
    setCategory('')

  }

  return <>
    <section className="hero">
      <small>PORTALUL CETĂȚEANULUI</small>
      <h1>Servicii publice</h1>
      <div className="filters">
        <label><Search size={20}/>
          <input aria-label="Caută după titlu" placeholder="Caută după titlu" value={query}
            onChange={event => setQuery(event.target.value)} />
        </label>
        <select aria-label="Categorie" value={category} onChange={event => setCategory(event.target.value)}>
          <option value="">Toate categoriile</option>
          {categories.map(name => <option key={name}>{name}</option>)}
        </select>
        <button onClick={reset}><RotateCcw size={16}/>Resetează</button>
      </div>
    </section>
    <h2>Rezultate ({filtered.length})</h2>
    {!filtered.length && <p>Niciun serviciu găsit. Încearcă alți termeni.</p>}
    <div className="grid">
      {filtered.map(item => <ServiceCard key={item.id} service={item}>
        <button onClick={() => onToggle(item.id)}>
          {favorites.includes(item.id) ? 'Elimină din favorite' : 'Adaugă la favorite'}
        </button>
      </ServiceCard>)}  
        </div>
  </>
}
