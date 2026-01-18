# Todo Application Backend - Phase II

This is the backend for the Phase II Todo Application, built with FastAPI and SQLModel.

## Features

- User authentication and authorization with JWT
- Multi-user support with isolated data
- Full CRUD operations for todos
- Priority levels and due dates for todos
- Secure API endpoints

## Tech Stack

- Python 3.11+
- FastAPI
- SQLModel
- Neon Serverless PostgreSQL
- JWT-based authentication

## Setup

1. Clone the repository
2. Navigate to the backend directory
3. Create a virtual environment:
   ```bash
   python -m venv venv
   ```
4. Activate the virtual environment:
   ```bash
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```
5. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
6. Create a `.env` file with the following variables:
   ```env
   DATABASE_URL=postgresql://neondb_owner:npg_UM2ZJiFHY9sR@ep-rough-cake-a7k45siu-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
   BETTER_AUTH_SECRET=4JzLRCWZHTHZ6gnmxl9zP4UOipGmGudV
   SECRET_KEY=your-secret-key-here
   ```
7. Run the application:
   ```bash
   uvicorn app.main:app --reload
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login a user
- `POST /api/auth/logout` - Logout a user
- `GET /api/auth/me` - Get current user info

### Todos
- `GET /api/todos` - Get all todos for the authenticated user
- `POST /api/todos` - Create a new todo
- `GET /api/todos/{id}` - Get a specific todo
- `PUT /api/todos/{id}` - Update a specific todo
- `DELETE /api/todos/{id}` - Delete a specific todo
- `PATCH /api/todos/{id}/toggle` - Toggle completion status of a todo

## Running Tests

```bash
pytest
```

## Docker

Build and run with Docker:

```bash
docker build -t todo-backend .
docker run -p 8000:8000 todo-backend
```