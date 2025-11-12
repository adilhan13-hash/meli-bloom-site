import React from 'react';
import { Link } from 'react-router-dom';
export default function Home(){
  return (<div className="text-center py-16">
    <h1 className="text-4xl mb-4">Meli Bloom</h1>
    <p className="mb-6">Нежный минимализм. Экзотические букеты. Доставка по Астане.</p>
    <Link to="/catalog" className="px-4 py-2 border rounded">Смотреть букеты</Link>
  </div>)
}
