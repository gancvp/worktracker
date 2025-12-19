.PHONY: up down backend-install frontend-install test lint build k8s-apply seed

up:
	docker compose up --build

down:
	docker compose down

backend-install:
	cd backend && pip install -r requirements-dev.txt

frontend-install:
	cd frontend && npm install

lint:
	cd backend && ruff check . && black --check .
	cd frontend && npm run lint

format:
	cd backend && black .
	cd frontend && npm run format

test:
	cd backend && pytest
	cd frontend && npm run test

build:
	docker compose build

seed:
	cd backend && python -m app.seed

k8s-apply:
	kubectl apply -f infra/k8s

