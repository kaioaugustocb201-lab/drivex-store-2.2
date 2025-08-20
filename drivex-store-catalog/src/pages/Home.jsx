import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section className="hero container">
      <div>
        <h1 style={{fontSize:'2.2rem',fontWeight:900,margin:'0 0 8px'}}>DriveX — peças automotivas com agilidade.</h1>
        <p style={{color:'#475569',marginBottom:16}}>Encontre freios, suspensão, iluminação e muito mais. Finalize seu pedido direto pelo WhatsApp.</p>
        <div style={{display:'flex',gap:10}}>
          <Link to="/catalog" className="btn">Ver catálogo</Link>
          <a href="https://wa.me/5537999440164?text=Olá!%20Vim%20pelo%20site%20da%20DriveX." className="btn secondary" target="_blank" rel="noreferrer">Fale no WhatsApp</a>
        </div>
      </div>
      <div className="heroCard">
        <div style={{fontSize:28,fontWeight:900}}>DX</div>
        <p style={{opacity:.9}}>Produtos selecionados, atendimento rápido e envio para todo o Brasil.</p>
        <ul style={{marginTop:12,lineHeight:1.9}}>
          <li>• Marcas confiáveis</li>
          <li>• Preços competitivos</li>
          <li>• Atendimento WhatsApp</li>
        </ul>
      </div>
    </section>
  )
}
