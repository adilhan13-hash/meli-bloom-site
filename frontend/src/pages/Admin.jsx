import React, { useState } from 'react';
import axios from 'axios';
export default function Admin(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [token,setToken]=useState(localStorage.getItem('melibloom_token')||'');
  async function login(e){ e.preventDefault(); try{ const res = await axios.post((import.meta.env.VITE_API_URL||'http://localhost:4000') + '/auth/login',{email,password}); localStorage.setItem('melibloom_token', res.data.token); setToken(res.data.token); alert('Вошли'); }catch(e){ alert('Ошибка'); } }
  if(!token) return (<form onSubmit={login} style={{maxWidth:420}}><h2>Админ вход</h2><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" className="block w-full mb-2"/><input value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" className="block w-full mb-2"/><button>Войти</button></form>);
  return (<div><h2>Админ панель (демо)</h2><p>Вы авторизованы.</p></div>);
}
