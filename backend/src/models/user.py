from sqlmodel import SQLModel, Field
from datetime import datetime
from typing import Optional
import uuid


def generate_uuid():
    return str(uuid.uuid4())


class User(SQLModel, table=True):
    __tablename__ = "users"

    id: str = Field(default_factory=generate_uuid, primary_key=True)
    email: str = Field(unique=True, index=True)
    name: str
    description: Optional[str] = None
    profile_json: Optional[str] = None  # Store as JSON string
    created_at: datetime = Field(default_factory=datetime.now)
    updated_at: datetime = Field(default_factory=datetime.now)