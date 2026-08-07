import { useState, useMemo } from 'react'
const PRODUCTS=[
  {id:1,name:'Leica M6 • 1984',price:2890,img:'https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?w=600',cat:'Rangefinder'},
  {id:2,name:'Hasselblad 500CM',price:1890,img:'https://images.unsplash.com/photo-1452780212940-6f5c84d4bc31?w=600',cat:'Medium Format'},
  {id:3,name:'Contax T2 Titanium',price:1250,img:'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600',cat:'Point & Shoot'},
  {id:4,name:'Nikon F3 HP',price:420,img:'https://images.unsplash.com/photo-1495745966610-2a67f2297e5e?w=600',cat:'SLR'},
  {id:5,name:'Rolleiflex 2.8F',price:2100,img:'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600',cat:'TLR'},
  {id:6,name:'Pentax 67ii',price:1650,img:'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600',cat:'Medium Format'},
]
export default function App(){
  const [q,setQ]=useState(''); const [cart,setCart]=useState<number[]>([])
  const [cat,setCat]=useState('All')
  const cats=['All',...Array.from(new Set(PRODUCTS.map(p=>p.cat)))]
  const filtered=useMemo(()=>PRODUCTS.filter(p=> (cat==='All'||p.cat===cat) && (p.name.toLowerCase().includes(q.toLowerCase()))),[q,cat])
  const total=cart.reduce((s,id)=>s+(PRODUCTS.find(p=>p.id===id)?.price||0),0)
  return (
    <div className="min-h-screen bg-[#fcfcf9] text-zinc-900">
      <nav className="sticky top-0 z-20 bg-[#fcfcf9]/80 backdrop-blur border-b border-zinc-200 px-6 py-4 flex justify-between">
        <div className="font-black tracking-tighter">GRAIN • MARKET</div>
        <div className="flex gap-2 items-center">
          <div className="text-xs px-3 py-1.5 rounded-full bg-zinc-900 text-white">{cart.length} cart • $${total}</div>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-wrap gap-3 mb-8">
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search cameras, lenses, film..." className="bg-white border border-zinc-200 rounded-full px-5 py-2.5 text-sm w-[280px] outline-none"/>
          <div className="flex gap-2">{cats.map(c=>(<button key={c} onClick={()=>setCat(c)} className={`px-4 py-2 rounded-full text-xs border ${cat===c?'bg-zinc-900 text-white border-zinc-900':'bg-white border-zinc-200'}`}>{c}</button>))}</div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {filtered.map(p=>(
            <div key={p.id} className="group bg-white border border-zinc-200 rounded-[20px] overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-zinc-100"><img src={p.img} className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-700"/></div>
              <div className="p-4 flex justify-between items-start">
                <div><div className="font-medium text-[15px]">{p.name}</div><div className="text-xs text-zinc-500 mt-1">{p.cat}</div></div>
                <div className="text-right"><div className="font-mono text-sm">$${p.price}</div><button onClick={()=>setCart([...cart,p.id])} className="mt-2 text-[11px] tracking-widest border border-zinc-900 px-3 py-1.5 rounded-full hover:bg-zinc-900 hover:text-white transition">ADD TO CART</button></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
