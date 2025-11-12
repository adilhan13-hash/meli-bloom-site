import React, { useEffect, useState } from 'react';
import axios from 'axios';
function ProductCard({p}){ return (<div style={{border:'1px solid #eee',padding:12,borderRadius:8}}><img src={p.images?.[0]||'https://via.placeholder.com/300x200'} alt="" style={{width:'100%',height:160,objectFit:'cover'}}/><h3>{p.title}</h3><p>{p.description}</p><b>{p.price} KZT</b></div>); }
export default function Catalog(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ axios.get(import.meta.env.VITE_API_URL + '/products').then(r=>setProducts(r.data)).catch(()=>{
    // demo products if backend not configured
    setProducts([
      { title:'Мини-букет', description:'Нежный букет в стиле минимализм', price:5000, images:['https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=800']},
      { title:'Экзотика', description:'Экзотический микс', price:12000, images:['https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800']}
    ]);
  }); },[]);
  return (<div className="grid" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:16}}>
    {products.map((p,i)=>(<ProductCard p={p} key={i}/>))}
  </div>)
}
