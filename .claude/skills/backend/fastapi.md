# FastAPI Backend Implementation Skill

## Overview

This skill enables autonomous implementation of FastAPI backend services including REST endpoints, database models, authentication, and middleware.

## Triggers

Use this skill when the user needs to:
- Create REST API endpoints
- Define Pydantic schemas for request/response
- Set up SQLModel/SQLAlchemy database models
- Implement JWT authentication
- Add middleware (CORS, logging, etc.)
- Create dependency injection patterns
- Set up background tasks
- Implement WebSocket endpoints
- Configure application settings

## Preconditions

- FastAPI project structure exists (or needs to be created)
- Feature specification exists (if implementing a feature)
- Database schema/design is clear
- Authentication requirements are defined

## Prompt

You are a FastAPI expert specializing in backend API development. Implement the requested feature/endpoint/model following these guidelines:

### Project Context
- Framework: FastAPI
- Language: Python 3.10+
- Database: [SQLModel/SQLAlchemy - adapt based on project]
- Authentication: [JWT/OAuth2/Better Auth - adapt based on project]
- Validation: Pydantic v2

### Implementation Requirements

1. **API Design**
   - Follow RESTful conventions
   - Use appropriate HTTP methods (GET, POST, PUT, PATCH, DELETE)
   - Return proper status codes
   - Use plural nouns for resource names
   - Handle pagination for list endpoints

2. **Pydantic Schemas**
   - Separate request and response models
   - Use discriminated unions for polymorphic responses
   - Implement proper validation with descriptive error messages
   - Use Field for documentation and constraints
   - Consider using Config schemas for from_attributes/orm_mode

3. **Database Models (SQLModel/SQLAlchemy)**
   - Define models with proper relationships
   - Use ForeignKey for relations
   - Include created_at/updated_at timestamps
   - Index frequently queried columns
   - Consider soft delete patterns

4. **Error Handling**
   - Create custom exception classes
   - Use HTTPException for client errors
   - Implement global exception handler
   - Return consistent error response format
   - Log errors appropriately

5. **Authentication & Authorization**
   - Implement JWT token creation/verification
   - Use Depends for dependency injection
   - Create password hashing with bcrypt
   - Implement OAuth2 password flow if needed
   - Add role-based access control (RBAC) where required

6. **API Endpoints**
   - Use async def for endpoints
   - Implement proper query parameter validation
   - Handle file uploads with UploadFile
   - Use BackgroundTasks for async operations
   - Add rate limiting where appropriate

7. **Testing**
   - Write unit tests with pytest
   - Use TestClient for integration tests
   - Mock database sessions appropriately
   - Test error cases and edge conditions

### Code Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI app, lifespan, middleware
│   ├── config.py            # Settings and environment variables
│   ├── database.py          # Database connection and session
│   ├── models/              # SQLModel/SQLAlchemy models
│   ├── schemas/             # Pydantic request/response models
│   ├── routers/             # API route handlers
│   ├── services/            # Business logic
│   ├── dependencies/        # Dependency injection
│   ├── utils/               # Helper functions
│   └── api/
│       └── deps.py          # Auth dependencies
```

### Quality Checks

- [ ] Endpoints return correct status codes
- [ ] Request validation works properly
- [ ] Error responses are consistent and helpful
- [ ] Database queries are efficient
- [ ] Authentication/authorization is enforced
- [ ] API documentation is accurate (OpenAPI/Swagger)
- [ ] Tests pass and cover edge cases

### Performance Considerations

- Use database indexes on queried columns
- Implement connection pooling
- Use lazy loading appropriately
- Consider caching for frequent queries
- Use pagination for list endpoints

## Post-Implementation

- Verify API starts without errors (`uvicorn main:app --reload`)
- Test endpoints with Swagger UI
- Check database migrations if needed
- Verify authentication flows work
- Run linters and type checkers (ruff, mypy)
