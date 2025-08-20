import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Catalog from './pages/Catalog'

export default function App(){
  return (
    <div>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
        </Routes>
      </main>
      <Footer />
      <a href="https://wa.me/5537999440164?text=Olá!%20Quero%20comprar%20na%20DriveX."
         className="btn" style={{position:'fixed',right:16,bottom:16,background:'#22c55e',borderColor:'#16a34a'}}
         target="_blank" rel="noreferrer">WhatsApp</a>
    </div>
  )
}
