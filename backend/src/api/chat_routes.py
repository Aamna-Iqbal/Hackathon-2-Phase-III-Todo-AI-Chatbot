from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Optional, List
from ..models.message import Message
from ..models.conversation import Conversation
from ..models.user import User
from ..services.database import get_db_session
from ..services.ai_agent import get_ai_agent, AIAgent
from ..api.deps import get_current_user
from pydantic import BaseModel
from sqlmodel import select
import json


router = APIRouter()


class ChatRequest(BaseModel):
    conversation_id: Optional[str] = None
    message: str


class ChatResponse(BaseModel):
    conversation_id: str
    response: str
    tool_calls: List[dict] = []


@router.post("/{user_id}/chat", response_model=ChatResponse)
async def chat(
    user_id: str,
    request: ChatRequest,
    current_user: str = Depends(get_current_user),
    db: AsyncSession = Depends(get_db_session)
):
    # Verify that the user_id in the path matches the authenticated user
    if user_id != current_user:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access denied: Cannot access another user's chat"
        )

    # Get or create conversation
    conversation_id = request.conversation_id
    if not conversation_id:
        # Create new conversation
        conversation = Conversation(user_id=user_id)
        db.add(conversation)
        await db.commit()
        await db.refresh(conversation)
        conversation_id = conversation.id
    else:
        # Verify conversation belongs to user
        stmt = select(Conversation).where(
            Conversation.id == conversation_id,
            Conversation.user_id == user_id
        )
        result = await db.execute(stmt)
        conversation = result.scalar_one_or_none()

        if not conversation:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Conversation not found"
            )

    # Save user message
    user_message = Message(
        user_id=user_id,
        conversation_id=conversation_id,
        role="user",
        content=request.message
    )
    db.add(user_message)
    await db.commit()

    # Get user preferences for personalization
    user_stmt = select(User).where(User.id == user_id)
    user_result = await db.execute(user_stmt)
    user = user_result.scalar_one_or_none()

    user_preferences = None
    if user and user.profile_json:
        try:
            user_preferences = json.loads(user.profile_json)
        except:
            user_preferences = None

    # Get conversation history
    stmt = select(Message).where(
        Message.conversation_id == conversation_id
    ).order_by(Message.created_at)
    result = await db.execute(stmt)
    messages = result.scalars().all()

    # Convert messages to the format expected by the AI agent
    conversation_history = [
        {"role": msg.role, "content": msg.content}
        for msg in messages
    ]

    # Process with AI agent (now with user preferences for personalization)
    ai_agent = get_ai_agent()
    ai_response = ai_agent.process_with_cohere(request.message, conversation_history, user_preferences)

    # Save AI response
    ai_message = Message(
        user_id=user_id,
        conversation_id=conversation_id,
        role="assistant",
        content=ai_response["response"]
    )
    db.add(ai_message)
    await db.commit()

    return ChatResponse(
        conversation_id=conversation_id,
        response=ai_response["response"],
        tool_calls=ai_response["tool_calls"]
    )