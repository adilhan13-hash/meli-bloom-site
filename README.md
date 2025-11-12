# Meli Bloom — Starter (Frontend + Backend)

This archive contains a minimal starter for **Meli Bloom**: a React frontend and a simple Express backend with admin stub.

## What is inside
- `frontend/` — Vite + React app (Tailwind-ready config included)
- `backend/` — Express API with products and auth routes

## Quick steps to run locally

1. Backend:
```bash
cd backend
npm install
# set MONGO_URI in .env if you have MongoDB, otherwise server works with in-memory fallback
npm run dev
```
2. Frontend:
```bash
cd frontend
npm install
npm run dev
```

Admin credentials (demo):
- email: admin@melibloom.kz
- password: melibloom123

Deploy: push this repo to GitHub and connect to Vercel. See `backend/.env.example` for env variables.
