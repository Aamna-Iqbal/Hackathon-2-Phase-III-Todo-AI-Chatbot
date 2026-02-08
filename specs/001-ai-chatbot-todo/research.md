# Research Summary: AI-Powered Todo Chatbot

## Decision: Tech Stack Selection
**Rationale**: Selected FastAPI + Neon PostgreSQL + SQLModel + Better Auth + Cohere API based on project requirements for stateless, scalable, and AI-powered task management system.

## Key Technologies Resolved:

### FastAPI
- **Decision**: Use FastAPI as the web framework
- **Rationale**: High-performance, async support, automatic API documentation, strong typing, and excellent Python ecosystem integration
- **Alternatives considered**: Flask, Django, Starlette
- **Chosen over**: Flask (less performant, fewer built-in features), Django (overkill for API-only service)

### Neon PostgreSQL
- **Decision**: Use Neon PostgreSQL as the database
- **Rationale**: Serverless PostgreSQL with branching, pooling, and autoscaling; compatible with standard PostgreSQL; good for variable loads
- **Alternatives considered**: Standard PostgreSQL, MySQL, MongoDB
- **Chosen over**: Standard PostgreSQL (requires more infrastructure management), NoSQL options (need relational features)

### SQLModel
- **Decision**: Use SQLModel as the ORM
- **Rationale**: From the same creator as FastAPI, combines SQLAlchemy and Pydantic, supports async operations, type hints
- **Alternatives considered**: SQLAlchemy, Tortoise ORM, Databases
- **Chosen over**: Pure SQLAlchemy (more verbose), Tortoise ORM (less mature)

### Better Auth
- **Decision**: Use Better Auth for authentication
- **Rationale**: Modern, secure, easy-to-use authentication solution with JWT support, social login options, and good FastAPI integration
- **Alternatives considered**: Auth0, Firebase Auth, custom JWT implementation
- **Chosen over**: Custom implementation (security concerns), other providers (tighter FastAPI integration with Better Auth)

### Cohere API
- **Decision**: Use Cohere API for AI inference
- **Rationale**: Strong language understanding, reliable API, good for tool-calling scenarios, cost-effective
- **Alternatives considered**: OpenAI API, Anthropic Claude, Hugging Face models
- **Chosen over**: OpenAI (higher costs), self-hosted models (complexity and maintenance)

## Architecture Patterns:

### Agent Architecture
- **Decision**: Implement Router Agent → Task Agent / User Agent pattern
- **Rationale**: Enables specialized agents for different tasks, follows OpenAI Agents SDK pattern, allows for extensibility
- **Implementation**: Router Agent will determine intent and delegate to appropriate specialized agents

### MCP Tools Pattern
- **Decision**: Implement all data operations through MCP tools
- **Rationale**: Maintains separation between AI reasoning and data operations, enables tool calling, follows constitutional requirements
- **Implementation**: All database operations will be wrapped in MCP-compatible tools

### Stateless Design
- **Decision**: Strictly stateless backend
- **Rationale**: Easier scaling, deployment, and maintenance; follows constitutional requirements
- **Implementation**: All state persisted in database, no session storage in memory

## Environment Variables Identified:
- DATABASE_URL: Connection string for Neon PostgreSQL
- COHERE_API_KEY: API key for Cohere service
- BETTER_AUTH_SECRET: Secret for JWT signing
- BETTER_AUTH_URL: Base URL for Better Auth service

## Database Migration Strategy:
- **Decision**: Use Alembic for database migrations
- **Rationale**: Standard for SQLAlchemy/SQLModel, supports versioning, rollback capabilities
- **Implementation**: Integrated with SQLModel for model-first migrations