# Implementation Plan: AI-Powered Todo Chatbot

**Branch**: `001-ai-chatbot-todo` | **Date**: 2026-02-05 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/001-ai-chatbot-todo/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implement a stateless FastAPI backend with AI chatbot capabilities for natural-language task management. The system will use Cohere API for inference, Better Auth for authentication, and Neon PostgreSQL for data persistence. The architecture follows an OpenAI Agents SDK-like pattern with a Router Agent delegating to Task/User Agents via MCP tools.

## Technical Context

**Language/Version**: Python 3.11
**Primary Dependencies**: FastAPI, Neon PostgreSQL, SQLModel, Better Auth, Official MCP SDK, Cohere API
**Storage**: Neon PostgreSQL database with SQLModel ORM
**Testing**: pytest for unit/integration tests
**Target Platform**: Linux server (cloud deployment)
**Project Type**: Web application (backend API + potential frontend integration)
**Performance Goals**: <3 second response time for 90% of AI queries, handle 100 concurrent users
**Constraints**: <200ms p95 for database operations, stateless operation (no in-memory state)
**Scale/Scope**: Support 10k users initially, with horizontal scaling capability

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- ✅ Purpose: Stateless FastAPI backend + AI chatbot for natural-language task management
- ✅ AI & Model: Using Cohere API for inference as required
- ✅ Stateless Rule: All state stored in Neon PostgreSQL, no in-memory state
- ✅ Authentication: Using Better Auth with JWT validation
- ✅ Agent Rules: Router Agent will delegate to Task/User Agents via MCP tools
- ✅ MCP Tools: Will implement required tools (add_task, list_tasks, etc.)
- ✅ Chat Endpoint: Will implement POST /api/{user_id}/chat as specified
- ✅ Database Models: Will implement Task, Conversation, Message, User models as specified
- ✅ Security & Errors: Will validate user_id ownership in every tool, return polite error messages

## Phase 0: Research & Unknown Resolution

- [x] Researched FastAPI framework for backend implementation
- [x] Researched Neon PostgreSQL and SQLModel for database layer
- [x] Researched Better Auth for authentication
- [x] Researched Cohere API for AI inference
- [x] Researched MCP SDK for tool integration
- [x] Created research.md with technology decisions and rationale

## Phase 1: Design & Contracts

- [x] Extracted entities from feature spec to create data-model.md
- [x] Generated API contracts for chat endpoint in contracts/chat-api-contract.md
- [x] Created quickstart.md with setup and usage instructions
- [x] Updated agent context with new technology stack

## Project Structure

### Documentation (this feature)

```text
specs/001-ai-chatbot-todo/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── models/
│   │   ├── __init__.py
│   │   ├── task.py
│   │   ├── conversation.py
│   │   ├── message.py
│   │   └── user.py
│   ├── services/
│   │   ├── __init__.py
│   │   ├── auth.py
│   │   ├── database.py
│   │   ├── ai_agent.py
│   │   └── mcp_tools.py
│   ├── api/
│   │   ├── __init__.py
│   │   ├── deps.py
│   │   ├── auth_routes.py
│   │   └── chat_routes.py
│   ├── core/
│   │   ├── __init__.py
│   │   ├── config.py
│   │   └── security.py
│   └── main.py
├── tests/
│   ├── unit/
│   ├── integration/
│   └── contract/
├── alembic/
│   ├── versions/
│   └── env.py
├── alembic.ini
├── requirements.txt
└── pyproject.toml
```

**Structure Decision**: Selected Option 2: Web application structure with separate backend/ directory to accommodate the FastAPI backend with Neon PostgreSQL and potential future frontend integration. The structure includes models, services, API routes, and core utilities as well as testing and database migration directories.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [None] | [No violations found] | [All constitutional requirements met] |

## Implementation Plan – AI Chatbot Todo Backend

### Phase 1 – Database Models & Setup
1. Set up project structure with required dependencies
   • Risk: low
   • Files affected: requirements.txt, pyproject.toml, alembic.ini
2. Implement database models (User, Task, Conversation, Message) using SQLModel
   • Risk: medium
   • Files affected: backend/src/models/user.py, backend/src/models/task.py, backend/src/models/conversation.py, backend/src/models/message.py
3. Set up database connection and configuration
   • Risk: low
   • Files affected: backend/src/core/config.py, backend/src/services/database.py
4. Create and run initial database migrations
   • Risk: medium
   • Files affected: alembic/versions/init_db.py

### Phase 2 – Authentication Layer
1. Integrate Better Auth for user authentication
   • Risk: medium
   • Files affected: backend/src/services/auth.py, backend/src/api/deps.py, backend/src/core/security.py
2. Implement JWT token validation dependency
   • Risk: medium
   • Files affected: backend/src/api/deps.py
3. Create user profile management endpoints
   • Risk: low
   • Files affected: backend/src/api/auth_routes.py

### Phase 3 – MCP Tools Implementation
1. Implement task management MCP tools with user ownership validation
   • Risk: high
   • Files affected: backend/src/services/mcp_tools.py
2. Implement user information MCP tool with field filtering
   • Risk: medium
   • Files affected: backend/src/services/mcp_tools.py
3. Create tool validation and error handling framework
   • Risk: medium
   • Files affected: backend/src/services/mcp_tools.py

### Phase 4 – AI Agent Architecture
1. Set up Cohere API integration and configuration
   • Risk: medium
   • Files affected: backend/src/core/config.py, backend/src/services/ai_agent.py
2. Implement Router Agent with delegation logic
   • Risk: high
   • Files affected: backend/src/services/ai_agent.py
3. Create Task Agent and User Agent implementations
   • Risk: high
   • Files affected: backend/src/services/ai_agent.py

### Phase 5 – Chat Endpoint Implementation
1. Create chat endpoint with conversation history loading
   • Risk: high
   • Files affected: backend/src/api/chat_routes.py
2. Implement message saving and retrieval logic
   • Risk: medium
   • Files affected: backend/src/api/chat_routes.py, backend/src/services/database.py
3. Integrate AI agent with tool calling into chat flow
   • Risk: high
   • Files affected: backend/src/api/chat_routes.py, backend/src/services/ai_agent.py

### Phase 6 – Security & Error Handling
1. Implement comprehensive input validation
   • Risk: medium
   • Files affected: backend/src/api/chat_routes.py, backend/src/services/mcp_tools.py
2. Add proper error handling and user-friendly messages
   • Risk: low
   • Files affected: backend/src/api/chat_routes.py, backend/src/services/ai_agent.py
3. Perform security audit for cross-user data access prevention
   • Risk: high
   • Files affected: All service and route files

### Final acceptance criteria
- Users can authenticate and access only their own data
- Natural language commands correctly translate to task operations via AI agent
- All database operations happen through MCP tools with proper user validation
- System maintains conversation context and responds appropriately
- Error conditions are handled gracefully with user-friendly messages
- Performance meets requirements (responses under 3 seconds)
