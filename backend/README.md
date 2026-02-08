# AI-Powered Todo Chatbot Backend

This is the backend service for an AI-powered todo chatbot that allows users to manage tasks using natural language.

## Features

- Natural language task management using AI
- Secure authentication with JWT
- Conversation history tracking
- Personalized user experience
- MCP tools for task operations

## Tech Stack

- FastAPI: Web framework
- SQLModel: Database ORM
- Neon PostgreSQL: Database
- Cohere API: AI inference
- Better Auth: Authentication

## Setup

1. Clone the repository
2. Install dependencies: `pip install -r requirements.txt`
3. Set up environment variables:
   - `DATABASE_URL`: PostgreSQL connection string
   - `COHERE_API_KEY`: Cohere API key
   - `BETTER_AUTH_SECRET`: JWT secret
   - `BETTER_AUTH_URL`: Better Auth service URL
4. Run the application: `uvicorn src.main:app --reload`

## API Endpoints

- `POST /api/{user_id}/chat`: Main chat endpoint for interacting with the AI assistant

## Architecture

The system follows a stateless architecture with all data stored in the PostgreSQL database. The AI agent processes natural language input and translates it into appropriate task management operations through MCP tools.