from datetime import date
from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from .. import crud, schemas
from ..database import get_db
from ..models import TaskPriority, TaskState

router = APIRouter(prefix="/tasks", tags=["tasks"])


@router.get("", response_model=schemas.PaginatedTasks)
def list_tasks(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=200),
    project_id: UUID | None = Query(None),
    state: TaskState | None = Query(None),
    priority: TaskPriority | None = Query(None),
    due_from: date | None = Query(None),
    due_to: date | None = Query(None),
    db: Session = Depends(get_db),
):
    total, items = crud.list_tasks(
        db,
        skip=skip,
        limit=limit,
        project_id=project_id,
        state=state,
        priority=priority,
        due_from=due_from,
        due_to=due_to,
    )
    return {"total": total, "items": items}


@router.post("", response_model=schemas.Task, status_code=status.HTTP_201_CREATED)
def create_task(task: schemas.TaskCreate, db: Session = Depends(get_db)):
    return crud.create_task(db, task)


@router.get("/{task_id}", response_model=schemas.Task)
def get_task(task_id: UUID, db: Session = Depends(get_db)):
    task = crud.get_task(db, task_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task


@router.put("/{task_id}", response_model=schemas.Task)
def update_task(task_id: UUID, task: schemas.TaskUpdate, db: Session = Depends(get_db)):
    updated = crud.update_task(db, task_id, task)
    if not updated:
        raise HTTPException(status_code=404, detail="Task not found")
    return updated


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_task(task_id: UUID, db: Session = Depends(get_db)):
    deleted = crud.delete_task(db, task_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Task not found")
    return None

