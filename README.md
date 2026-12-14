# Kaviya C — Fantasy Adventure Full-Stack Portfolio

A full-stack Software Developer Fresher portfolio built with **React.js (Vite)** and **Python Django + Django REST Framework + SQLite**, designed around a deep-blue 3D fantasy snowy adventure world.

## Running Locally

### 1. Start the Django Backend

```powershell
cd Kaviya_Portfolio/backend
.\venv\Scripts\python.exe manage.py migrate
.\venv\Scripts\python.exe manage.py runserver 127.0.0.1:8001
```

API endpoints:
- `GET /api/health/` — Health check
- `POST /api/contact/` — Validates and saves contact form submissions in `db.sqlite3`

### 2. Start the React Frontend

```powershell
cd Kaviya_Portfolio/frontend
npm run dev
```

Open `http://localhost:5174` in your browser.
