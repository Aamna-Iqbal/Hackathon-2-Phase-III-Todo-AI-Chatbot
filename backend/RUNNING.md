# Todo App Backend - How to Run

## Prerequisites
- Python 3.11+
- pip package manager

## Setup and Running Instructions

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Activate the virtual environment:
   ```bash
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

3. Install dependencies (if not already installed):
   ```bash
   pip install -r requirements.txt
   ```

4. Create a `.env` file with the required environment variables:
   ```env
   DATABASE_URL=sqlite:///./todo_app.db
   BETTER_AUTH_SECRET=4JzLRCWZHTHZ6gnmxl9zP4UOipGmGudV
   SECRET_KEY=your-super-secret-and-secure-key-change-me
   ```

5. Initialize the database:
   ```bash
   python init_db.py
   ```

6. Run the application:
   ```bash
   uvicorn app.main:app --reload
   ```

## API Documentation
Once the server is running, you can access:
- API Documentation: http://127.0.0.1:8000/docs
- Health Check: http://127.0.0.1:8000/health

## Available Endpoints
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login a user
- `POST /api/auth/logout` - Logout a user
- `GET /api/auth/me` - Get current user info
- `GET /api/todos` - Get all todos for the authenticated user
- `POST /api/todos` - Create a new todo
- `GET /api/todos/{id}` - Get a specific todo
- `PUT /api/todos/{id}` - Update a specific todo
- `DELETE /api/todos/{id}` - Delete a specific todo
- `PATCH /api/todos/{id}/toggle` - Toggle completion status of a todo