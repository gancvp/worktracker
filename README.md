# Work Tracker

A full-stack reference app for tracking projects and tasks. React + TypeScript frontend, FastAPI backend, PostgreSQL database, Docker/Kubernetes manifests, CI/CD, and tests.

```
                       +--------------+
   Browser ──► Frontend| React + MUI  |──► /api
                       +--------------+
                               │
                               ▼
                      +----------------+
                      | FastAPI + ORM |
                      +----------------+
                               │
                               ▼
                         PostgreSQL
```

## Repo layout
- `backend/` FastAPI app, Alembic migrations, tests
- `frontend/` React + Vite UI with master list, master-detail, freeform editor
- `infra/` Docker Compose + Kubernetes manifests
- `docs/` Architecture notes
- `.github/workflows/` CI/CD pipelines

## Prereqs
- Docker + docker compose
- Python 3.11+
- Node 20+

## Quickstart (one command)
```bash
cp .env.example .env
make up
```
- Backend: http://localhost:8000/docs
- Frontend: http://localhost:5173

## Local dev
```bash
# Backend
python -m venv .venv && source .venv/bin/activate
make backend-install
uvicorn app.main:app --reload --port 8000 --app-dir backend

# Frontend
make frontend-install
cd frontend && npm run dev
```

## Tests & lint
```bash
make lint
make test
```

## Database
- Connection: `WORKTRACKER_DATABASE_URL` (see `.env.example`)
- Apply migrations: `cd backend && alembic upgrade head`
- Seed sample data: `make seed`

## Build images
```bash
make build
```
Images: `worktracker-backend`, `worktracker-frontend`.

## Kubernetes (demo)
```bash
kubectl apply -f infra/k8s
# port-forward backend if no ingress
kubectl -n worktracker port-forward svc/worktracker-backend 8000:8000
```
Manifests include namespace, ConfigMap/Secret samples, Postgres StatefulSet (demo only), Deployments + Services, Ingress (nginx), probes, and backend HPA.

## CI/CD
- `ci.yml`: PR lint/tests + docker build
- `deploy.yml`: On `main`, build/push images to GHCR and publish k8s manifest artifact. Optional deploy using `KUBECONFIG_CONTENTS` secret.

## Environment variables
- `WORKTRACKER_DATABASE_URL` PostgreSQL connection string
- `WORKTRACKER_LOG_LEVEL` Log level (default INFO)
- `WORKTRACKER_ENVIRONMENT` Environment name
- `VITE_API_BASE_URL` Frontend API base (default http://localhost:8000/api)
- `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` used by Compose/K8s

## Features
- Projects with status; Tasks with priority/state/due date; master-detail and freeform task editor
- Filtering tasks by project/state/priority/due ranges
- Problem+JSON validation errors and structured JSON logging
- Health probes `/health/live` and `/health/ready`

## Design choices
- FastAPI + SQLAlchemy for straightforward REST and migrations (Alembic)
- Material UI for fast, consistent UX; custom theme for non-default look
- Docker Compose for simple local run; K8s manifests for cluster reference with probes and HPA
- GH Actions pipelines cache dependencies and build images for reproducibility
