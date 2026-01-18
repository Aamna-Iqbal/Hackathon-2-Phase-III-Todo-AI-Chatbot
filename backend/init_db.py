#!/usr/bin/env python
"""
Database initialization script
"""

from sqlmodel import SQLModel
from app.database import engine
from app.models.user import User
from app.models.todo import Todo

def init_db():
    print("Initializing database...")
    SQLModel.metadata.create_all(bind=engine)
    print("Database initialized successfully!")

if __name__ == "__main__":
    init_db()