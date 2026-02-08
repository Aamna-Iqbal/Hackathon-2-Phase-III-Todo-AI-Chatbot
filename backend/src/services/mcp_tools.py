from typing import List, Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from fastapi import HTTPException, status
from ..models.task import Task
from ..models.user import User


async def add_task(
    db: AsyncSession,
    user_id: str,
    title: str,
    description: Optional[str] = None
) -> Task:
    # Verify user owns this task
    user_exists_stmt = select(User).where(User.id == user_id)
    user_result = await db.execute(user_exists_stmt)
    user = user_result.scalar_one_or_none()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    task = Task(
        user_id=user_id,
        title=title,
        description=description
    )
    db.add(task)
    await db.commit()
    await db.refresh(task)
    return task


async def list_tasks(
    db: AsyncSession,
    user_id: str,
    status_filter: Optional[str] = "all"
) -> List[Task]:
    # Verify user owns these tasks
    stmt = select(Task).where(Task.user_id == user_id)
    
    if status_filter == "pending":
        stmt = stmt.where(Task.completed == False)
    elif status_filter == "completed":
        stmt = stmt.where(Task.completed == True)
    
    result = await db.execute(stmt)
    tasks = result.scalars().all()
    return tasks


async def complete_task(
    db: AsyncSession,
    user_id: str,
    task_id: str
) -> Task:
    # Verify user owns this task
    stmt = select(Task).where(Task.id == task_id, Task.user_id == user_id)
    result = await db.execute(stmt)
    task = result.scalar_one_or_none()
    
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to user"
        )
    
    task.completed = True
    await db.commit()
    await db.refresh(task)
    return task


async def delete_task(
    db: AsyncSession,
    user_id: str,
    task_id: str
) -> bool:
    # Verify user owns this task
    stmt = select(Task).where(Task.id == task_id, Task.user_id == user_id)
    result = await db.execute(stmt)
    task = result.scalar_one_or_none()
    
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to user"
        )
    
    await db.delete(task)
    await db.commit()
    return True


async def update_task(
    db: AsyncSession,
    user_id: str,
    task_id: str,
    title: Optional[str] = None,
    description: Optional[str] = None
) -> Task:
    # Verify user owns this task
    stmt = select(Task).where(Task.id == task_id, Task.user_id == user_id)
    result = await db.execute(stmt)
    task = result.scalar_one_or_none()
    
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found or does not belong to user"
        )
    
    if title is not None:
        task.title = title
    if description is not None:
        task.description = description
    
    await db.commit()
    await db.refresh(task)
    return task


async def get_user_info(
    db: AsyncSession,
    user_id: str,
    fields: Optional[List[str]] = None
) -> dict:
    # Verify user exists
    stmt = select(User).where(User.id == user_id)
    result = await db.execute(stmt)
    user = result.scalar_one_or_none()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Return only requested fields or all fields if none specified
    user_data = {}
    if fields is None or 'email' in fields:
        user_data['email'] = user.email
    if fields is None or 'name' in fields:
        user_data['name'] = user.name
    if fields is None or 'description' in fields:
        user_data['description'] = user.description
    if fields is None or 'profile' in fields:
        user_data['profile'] = user.profile_json
    
    return user_data