import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { services } from './services'

export default function Details() {
  const { id } = useParams()
  const service = services.find(item => item.id === id)
  if (!service) return <><h1>Serviciu inexistent</h1><Link to="/">Vezi catalogul</Link></>

  return <>
    <Link to="/">← Înapoi la servicii</Link>
    <h1>{service.title}</h1>
    <p>{service.description}</p>
    <article>
      <p>Taxă • <strong>{service.fee === 0 ? 'Gratuit' : service.fee + ' lei'}</strong></p>
      <p>Termen • {service.days} zile lucrătoare</p>
      <h2>Acte necesare</h2>
      <ul>{service.docs.map(doc => <li key={doc}>{doc}</li>)}</ul>
    </article>
  </>
}
