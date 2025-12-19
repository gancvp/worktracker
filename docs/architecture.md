# Work Tracker Architecture

- **Frontend:** React + TypeScript (Vite, MUI) talking to the API via REST. Routing handled client-side with React Router. Components cover master list, master-detail, and a freeform editor.
- **Backend:** FastAPI with SQLAlchemy, structured logging, and Problem+JSON validation responses. Alembic handles migrations; seed script provides demo data.
- **Database:** PostgreSQL with indexes on frequent filters. Connection string configured via `WORKTRACKER_DATABASE_URL`.
- **Infra:** Docker Compose for local dev; Kubernetes manifests in `infra/k8s` for demo deployment with readiness/liveness probes and HPA.
- **CI/CD:** GitHub Actions for lint/test on PRs and image build/push on `main` with manifest artifact.
