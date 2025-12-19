from datetime import date
from typing import List, Optional
from uuid import UUID
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from . import models, schemas


def list_projects(db: Session, skip: int = 0, limit: int = 20, search: Optional[str] = None):
    query = select(models.Project)
    if search:
        query = query.where(func.lower(models.Project.name).like(f"%{search.lower()}%"))
    total = db.scalar(select(func.count()).select_from(query.subquery()))
    projects = db.execute(query.order_by(models.Project.created_at.desc()).offset(skip).limit(limit))
    return total or 0, [row[0] for row in projects.all()]


def get_project(db: Session, project_id: UUID):
    return db.get(models.Project, project_id)


def create_project(db: Session, project: schemas.ProjectCreate):
    db_project = models.Project(**project.model_dump())
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project


def update_project(db: Session, project_id: UUID, project: schemas.ProjectUpdate):
    db_project = get_project(db, project_id)
    if not db_project:
        return None
    for field, value in project.model_dump(exclude_unset=True).items():
        setattr(db_project, field, value)
    db.commit()
    db.refresh(db_project)
    return db_project


def delete_project(db: Session, project_id: UUID) -> bool:
    db_project = get_project(db, project_id)
    if not db_project:
        return False
    db.delete(db_project)
    db.commit()
    return True


def list_tasks(
    db: Session,
    skip: int = 0,
    limit: int = 50,
    project_id: Optional[UUID] = None,
    state: Optional[models.TaskState] = None,
    priority: Optional[models.TaskPriority] = None,
    due_from: Optional[date] = None,
    due_to: Optional[date] = None,
):
    query = select(models.Task)
    if project_id:
        query = query.where(models.Task.project_id == project_id)
    if state:
        query = query.where(models.Task.state == state)
    if priority:
        query = query.where(models.Task.priority == priority)
    if due_from:
        query = query.where(models.Task.due_date >= due_from)
    if due_to:
        query = query.where(models.Task.due_date <= due_to)

    total = db.scalar(select(func.count()).select_from(query.subquery()))
    tasks = db.execute(query.order_by(models.Task.updated_at.desc()).offset(skip).limit(limit))
    return total or 0, [row[0] for row in tasks.all()]


def get_task(db: Session, task_id: UUID):
    return db.get(models.Task, task_id)


def create_task(db: Session, task: schemas.TaskCreate):
    db_task = models.Task(**task.model_dump())
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task


def update_task(db: Session, task_id: UUID, task: schemas.TaskUpdate):
    db_task = get_task(db, task_id)
    if not db_task:
        return None
    for field, value in task.model_dump(exclude_unset=True).items():
        setattr(db_task, field, value)
    db.commit()
    db.refresh(db_task)
    return db_task


def delete_task(db: Session, task_id: UUID) -> bool:
    db_task = get_task(db, task_id)
    if not db_task:
        return False
    db.delete(db_task)
    db.commit()
    return True

