import React from 'react'
import ProductCard from '../components/ProductCard'

const PRODUCTS = [
  { id: 1, name: "Pastilha de Freio Dianteira", price: 120.00, category: "Freios", brand: "Bosch", sku: "FRD-001", image: "https://images.unsplash.com/photo-1610465299998-f2c690d75bb1?q=80&w=800&auto=format&fit=crop" },
  { id: 2, name: "Amortecedor Traseiro", price: 350.00, category: "Suspensão", brand: "Cofap", sku: "SUS-210", image: "https://images.unsplash.com/photo-1610465299442-55aa3a1e9b25?q=80&w=800&auto=format&fit=crop" },
  { id: 3, name: "Óleo de Motor 5W30 (1L)", price: 90.00, category: "Lubrificantes", brand: "Mobil", sku: "LUB-501", image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=800&auto=format&fit=crop" },
  { id: 4, name: "Lâmpada LED H7", price: 75.00, category: "Iluminação", brand: "Philips", sku: "ILU-120", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop" },
  { id: 5, name: "Bateria Automotiva 60Ah", price: 480.00, category: "Elétrica", brand: "Heliar", sku: "BAT-600", image: "https://images.unsplash.com/photo-1605859465655-c58a1a5f1a9d?q=80&w=800&auto=format&fit=crop" },
]

export default function Catalog(){
  return (
    <section>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'end',gap:16, marginBottom:16}}>
        <div>
          <h2 style={{fontSize:'1.6rem',fontWeight:900,margin:0}}>Catálogo</h2>
          <p style={{color:'#64748b',margin:'6px 0 0'}}>Produtos de exemplo. Você pode editar a lista em <code>/src/pages/Catalog.jsx</code>.</p>
        </div>
      </div>

      <div className="grid cards">
        {PRODUCTS.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
    </section>
  )
}
