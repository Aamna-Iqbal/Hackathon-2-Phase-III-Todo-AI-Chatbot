# Todo Application - Phase II Backend Specification

## 1. Overview

This document specifies the backend requirements for Phase II of the Todo Application. The backend will be a secure, multi-user API built with FastAPI that integrates with the Next.js frontend.

## 2. Functional Requirements

### 2.1 User Management
- User registration with email and password
- User login/logout functionality
- JWT-based authentication and authorization
- User profile retrieval

### 2.2 Todo Operations
- Create new todos with title, description, priority, and due date
- Retrieve all todos for authenticated user
- Retrieve a specific todo by ID
- Update existing todos
- Delete todos
- Mark todos as completed/incomplete
- Filter and sort todos

### 2.3 Multi-user Support
- Each user has their own set of todos
- Users cannot access other users' todos
- Proper authentication required for all todo operations

## 3. Technical Requirements

### 3.1 Technology Stack
- Language: Python 3.11+
- Framework: FastAPI
- ORM: SQLModel
- Database: Neon Serverless PostgreSQL
- Authentication: Better Auth (JWT verification)
- API Style: REST
- Server: Uvicorn

### 3.2 Database Schema
- Users table with id, email, created_at fields
- Todos table with id, title, description, completed, priority, due_date, created_at, updated_at, user_id fields
- Proper foreign key relationships

### 3.3 API Endpoints

#### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user info

#### Todo Endpoints
- `GET /api/todos` - Get all todos for authenticated user
- `POST /api/todos` - Create new todo
- `GET /api/todos/{id}` - Get specific todo by ID
- `PUT /api/todos/{id}` - Update todo
- `DELETE /api/todos/{id}` - Delete todo
- `PATCH /api/todos/{id}/toggle` - Toggle todo completion status

### 3.4 Security Requirements
- All endpoints except auth endpoints require authentication
- JWT token validation using Better Auth
- Proper input validation and sanitization
- Rate limiting to prevent abuse
- SQL injection prevention through ORM

### 3.5 Error Handling
- Consistent error response format
- Proper HTTP status codes
- Detailed error messages for debugging

## 4. Environment Variables
- `BETTER_AUTH_SECRET` - Secret key for JWT verification
- `DATABASE_URL` - Connection string for Neon PostgreSQL database
- `SECRET_KEY` - Secret key for additional security measures
- `ALGORITHM` - Algorithm for JWT encoding/decoding
- `ACCESS_TOKEN_EXPIRE_MINUTES` - Token expiration time

## 5. Deployment Requirements
- Docker support for containerization
- Configuration for production deployment
- Health check endpoint

## 6. Testing Requirements
- Unit tests for all API endpoints
- Integration tests for authentication flows
- Database integration tests
- Security tests for authentication/authorization