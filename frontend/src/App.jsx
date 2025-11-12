import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Admin from './pages/Admin';
export default function App(){
  return (<div className="min-h-screen font-sans">
    <header className="p-4 border-b">
      <div className="container mx-auto flex justify-between">
        <Link to="/" className="text-xl font-bold">Meli Bloom</Link>
        <nav><Link to="/catalog" className="mr-4">Каталог</Link><Link to="/admin">Админ</Link></nav>
      </div>
    </header>
    <main className="container mx-auto p-4">
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/catalog" element={<Catalog/>} />
        <Route path="/admin" element={<Admin/>} />
      </Routes>
    </main>
  </div>);
}
