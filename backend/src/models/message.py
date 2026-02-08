from sqlmodel import SQLModel, Field
from datetime import datetime
import uuid


def generate_uuid():
    return str(uuid.uuid4())


class Message(SQLModel, table=True):
    __tablename__ = "messages"

    user_id: str = Field(index=True)
    id: str = Field(default_factory=generate_uuid, primary_key=True)
    conversation_id: str = Field(index=True)
    role: str  # 'user' or 'assistant'
    content: str
    created_at: datetime = Field(default_factory=datetime.now)