from sqlmodel import SQLModel, Field
from datetime import datetime
from typing import Optional
import uuid


def generate_uuid():
    return str(uuid.uuid4())


class Task(SQLModel, table=True):
    __tablename__ = "tasks"

    user_id: str = Field(index=True)
    id: str = Field(default_factory=generate_uuid, primary_key=True)
    title: str
    description: Optional[str] = None
    completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.now)
    updated_at: datetime = Field(default_factory=datetime.now)