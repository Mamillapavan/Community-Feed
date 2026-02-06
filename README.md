# Community Feed (Playto) - Prototype

This repo contains a prototype Community Feed with threaded comments and a dynamic leaderboard.

Backend: Django + DRF
Frontend: React (Vite) + Tailwind (minimal)
Database: SQLite

See EXPLAINER.md for architecture notes and the leaderboard query.

Quick start (backend):

1. Create a virtualenv and install requirements:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r backend/requirements.txt
```

2. Run migrations and start server:

```powershell
cd backend
python manage.py migrate
python manage.py createsuperuser  # optional
python manage.py runserver
```

Frontend:

1. cd frontend
2. npm install
3. npm run dev

Both servers run locally; API base is `http://localhost:8000/api/`.
