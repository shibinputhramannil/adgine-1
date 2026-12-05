# Adgine Creators Academy

Starter full-stack scaffold for the Adgine Creators Academy website.

## Requirements

- Node.js 20+ and npm
- Python 3.12 recommended (3.10+ compatible with the declared packages)

## Run locally

Open two terminals from the repository root.

### Backend (Django + DRF)

```powershell
cd backend
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
python manage.py migrate
python manage.py seed_brochure
python manage.py runserver
```

The API health check is at <http://localhost:8000/api/health/>. Starter module data is available at <http://localhost:8000/api/modules/>. The seeded curriculum is intentionally partial and needs confirmation against the brochure/client.

To use the Django admin, create an administrator with `python manage.py createsuperuser`, then visit <http://localhost:8000/admin/>.

### Frontend (Vite + React + TypeScript)

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Open <http://localhost:5173/>. The frontend links to the local health endpoint by default. Set `VITE_API_URL` in `frontend/.env` if the API uses another base URL.

## Production note

The checked-in `.env.example` files are local development examples. Set a strong `SECRET_KEY`, `DEBUG=False`, production `ALLOWED_HOSTS`, database URL and exact frontend CORS origin before deployment. Never commit `.env` files.
