import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header(){
  const { pathname } = useLocation()
  return (
    <header className="header">
      <div className="container" style={{display:'flex',alignItems:'center',gap:16}}>
        <div className="brand">
          <div className="logo">DX</div>
          <div>
            <div style={{fontWeight:900}}>DriveX</div>
            <div style={{fontSize:12,color:'#64748b'}}>Peças automotivas</div>
          </div>
        </div>
        <nav style={{marginLeft:'auto',display:'flex',gap:14}}>
          <Link to="/" className={pathname==='/'?'badge':''}>Início</Link>
          <Link to="/catalog" className={pathname.startsWith('/catalog')?'badge':''}>Catálogo</Link>
        </nav>
      </div>
    </header>
  )
}
