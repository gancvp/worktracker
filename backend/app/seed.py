import uuid
from datetime import date, timedelta

from .database import SessionLocal
from . import models


PROJECTS = [
    {"name": "Website Revamp", "description": "Refresh marketing site", "status": models.ProjectStatus.Active},
    {"name": "Mobile App", "description": "New mobile experience", "status": models.ProjectStatus.Active},
    {"name": "Internal Tools", "description": "Developer productivity", "status": models.ProjectStatus.Archived},
]


def seed():
    db = SessionLocal()
    try:
        for proj in PROJECTS:
            project = models.Project(**proj)
            db.add(project)
            db.flush()
            for i in range(3):
                db.add(
                    models.Task(
                        project_id=project.id,
                        title=f"Task {i + 1} for {project.name}",
                        description="Seed task",
                        priority=models.TaskPriority.Medium,
                        state=models.TaskState.Todo,
                        due_date=date.today() + timedelta(days=i * 3),
                    )
                )
        db.commit()
    finally:
        db.close()


if __name__ == "__main__":
    seed()

