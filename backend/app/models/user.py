from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, List
from datetime import datetime
from .todo import Todo


class UserBase(SQLModel):
    email: str = Field(unique=True, index=True)


class User(UserBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True)
    hashed_password: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

    # Relationship with Todo
    todos: List[Todo] = Relationship(back_populates="user")


class UserCreate(UserBase):
    email: str
    password: str


class UserLogin(SQLModel):
    email: str
    password: str


class UserResponse(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True