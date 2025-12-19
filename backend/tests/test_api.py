import os
from datetime import date

os.environ["WORKTRACKER_DATABASE_URL"] = "sqlite:///:memory:"

from fastapi.testclient import TestClient

from app.main import app, Base, engine
from app.database import SessionLocal

# Create schema for sqlite test DB
Base.metadata.create_all(bind=engine)
client = TestClient(app)


def test_create_project_and_task_flow():
    resp = client.post("/api/projects", json={"name": "Test Project", "description": "desc"})
    assert resp.status_code == 201, resp.text
    project = resp.json()

    task_payload = {
        "project_id": project["id"],
        "title": "First Task",
        "priority": "High",
        "state": "Todo",
        "description": "Do something",
        "due_date": date.today().isoformat(),
    }
    task_resp = client.post("/api/tasks", json=task_payload)
    assert task_resp.status_code == 201, task_resp.text
    task = task_resp.json()
    assert task["project_id"] == project["id"]

    list_resp = client.get(f"/api/tasks?project_id={project['id']}&state=Todo")
    assert list_resp.status_code == 200
    body = list_resp.json()
    assert body["total"] == 1
    assert body["items"][0]["id"] == task["id"]


def test_health_endpoints():
    r1 = client.get("/health/live")
    r2 = client.get("/health/ready")
    assert r1.status_code == 200
    assert r2.status_code == 200
    assert r1.json()["status"] == "ok"
    assert r2.json()["status"] == "ready"

