import React from 'react'
import { Link } from 'react-router-dom'
import { services } from './services'
import ServiceCard from './ServiceCard'

export default function Favorites({ favorites, onToggle }) {
  const saved = services.filter(item => favorites.includes(item.id))

  return <>
    <h1>Servicii favorite</h1>
    {!saved.length && <>
      <p>Nu ai niciun serviciu salvat.</p>
      <Link to="/">Vezi catalogul</Link>
    </>}
    <div className="grid">
      {saved.map(item => <ServiceCard key={item.id} service={item}>
        <button onClick={() => onToggle(item.id)}>Elimină din favorite</button>
      </ServiceCard>)}
    </div>
  </>
}