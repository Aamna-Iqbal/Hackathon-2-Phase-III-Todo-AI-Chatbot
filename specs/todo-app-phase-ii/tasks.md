# Todo Application - Phase II Backend Tasks

## 1. Project Setup Tasks

### Task 1.1: Create Backend Directory Structure
- [x] Create backend directory
- [x] Create app/, models/, schemas/, api/, utils/ subdirectories
- [x] Create tests/ directory
- [x] Initialize __init__.py files in each directory

### Task 1.2: Set Up Dependencies
- [x] Create requirements.txt with all necessary packages
- [ ] Install dependencies in virtual environment

### Task 1.3: Configure Environment Variables
- [x] Create config.py with Pydantic BaseSettings
- [x] Define all required environment variables
- [x] Set up configuration loading

## 2. Database Model Tasks

### Task 2.1: Implement User Model
- [x] Create User model in models/user.py using SQLModel
- [x] Define fields: id, email, hashed_password, created_at
- [x] Add proper constraints and validations

### Task 2.2: Implement Todo Model
- [x] Create Todo model in models/todo.py using SQLModel
- [x] Define fields: id, title, description, completed, priority, due_date, created_at, updated_at, user_id
- [x] Establish relationship with User model
- [x] Add proper constraints and validations

### Task 2.3: Set Up Database Connection
- [x] Create database.py with engine and session setup
- [x] Implement get_session dependency
- [x] Add database initialization logic

## 3. Authentication System Tasks

### Task 3.1: Implement JWT Verification Utility
- [x] Create utils/auth.py for JWT token verification
- [x] Implement verify_token function using Better Auth
- [x] Create get_current_user dependency

### Task 3.2: Create Authentication Endpoints
- [x] Create api/auth.py with register endpoint
- [x] Implement login endpoint
- [x] Add logout endpoint
- [x] Create get current user endpoint

### Task 3.3: Set Up Authentication Dependencies
- [x] Create api/deps.py with authentication dependencies
- [x] Implement proper error handling for auth failures

## 4. Todo API Tasks

### Task 4.1: Create Todo Schemas
- [x] Create schemas/todo.py with TodoBase, TodoCreate, TodoUpdate, TodoResponse
- [x] Add proper validation rules
- [x] Include Pydantic models for request/response validation

### Task 4.2: Implement Todo CRUD Endpoints
- [x] Create api/todos.py with GET /api/todos endpoint
- [x] Implement POST /api/todos endpoint
- [x] Add GET /api/todos/{id} endpoint
- [x] Create PUT /api/todos/{id} endpoint
- [x] Implement DELETE /api/todos/{id} endpoint
- [x] Add PATCH /api/todos/{id}/toggle endpoint

### Task 4.3: Add Authorization Checks
- [x] Ensure all todo endpoints check user ownership
- [x] Prevent users from accessing other users' todos
- [x] Add proper error responses for unauthorized access

## 5. Main Application Tasks

### Task 5.1: Create Main Application
- [x] Create main.py with FastAPI app instance
- [x] Include authentication and todos routers
- [x] Add CORS middleware
- [x] Set up lifespan event handlers for database

### Task 5.2: Add Error Handlers
- [x] Implement global exception handlers
- [x] Create consistent error response format
- [x] Handle validation errors appropriately

## 6. Testing Tasks

### Task 6.1: Set Up Test Configuration
- [x] Create tests/conftest.py with test fixtures
- [x] Set up test database
- [x] Create test client fixture

### Task 6.2: Write Authentication Tests
- [x] Create tests/test_auth.py with registration tests
- [x] Implement login tests
- [x] Add current user tests

### Task 6.3: Write Todo API Tests
- [x] Create tests/test_todos.py with CRUD operation tests
- [x] Test authorization requirements
- [x] Test error conditions

## 7. Deployment Tasks

### Task 7.1: Create Docker Configuration
- [x] Create Dockerfile for backend
- [x] Add docker-compose.yml for easy deployment
- [x] Configure environment variables for Docker

### Task 7.2: Finalize Documentation
- [x] Enable Swagger UI and ReDoc
- [x] Add health check endpoint
- [x] Create README.md with setup instructions