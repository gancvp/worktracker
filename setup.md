# 0) Prereqs
brew install python@3.11 node git docker docker-compose libpq
# Ensure Docker Desktop is installed and running.

# 1) Clone repo
git clone <your-repo-url> e2e && cd e2e

# 2) Env
cp .env.example .env
# If running backend outside Docker, set WORKTRACKER_DATABASE_URL to use localhost:
# WORKTRACKER_DATABASE_URL=postgresql+psycopg://postgres:postgres@localhost:5432/worktracker

# 3) Python venv + deps
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip setuptools wheel
pip install -r backend/requirements-dev.txt

# 4) Start services with Docker Compose (db + backend + frontend)
docker compose up --build

# 5) (Optional) Run locally without Docker
# Terminal 1: start Postgres via brew services or docker compose up db -d
# Terminal 2:
source .venv/bin/activate
cd backend
alembic upgrade head
python -m app.seed
python -m uvicorn app.main:app --reload --port 8000 --app-dir .
# Terminal 3:
cd frontend
npm install
npm run dev

# 6) URLs
# API docs: http://localhost:8000/docs
# Frontend:  http://localhost:5173
