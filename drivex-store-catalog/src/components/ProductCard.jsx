import React from 'react'

export default function ProductCard({ p }){
  const msg = encodeURIComponent(`Olá! Tenho interesse em ${p.name} (SKU: ${p.sku}) por R$ ${p.price.toFixed(2)}.`)
  const wa = `https://wa.me/5537999440164?text=${msg}`

  return (
    <div className="card">
      <img className="thumb" src={p.image} alt={p.name} />
      <div className="pad">
        <div className="badge">{p.brand} • {p.sku}</div>
        <h3 style={{margin:'8px 0 4px',fontSize:'1.05rem'}}>{p.name}</h3>
        <div className="price">R$ {p.price.toFixed(2)}</div>
        <div style={{marginTop:12, display:'flex',gap:8}}>
          <a className="btn" href={wa} target="_blank" rel="noreferrer">Comprar no WhatsApp</a>
        </div>
      </div>
    </div>
  )
}
