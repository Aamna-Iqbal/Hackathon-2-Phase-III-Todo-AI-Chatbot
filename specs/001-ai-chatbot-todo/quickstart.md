# Quickstart Guide: AI-Powered Todo Chatbot

## Prerequisites
- Python 3.11+
- pip package manager
- Access to Cohere API (API key)
- PostgreSQL-compatible database (Neon recommended)

## Setup Instructions

### 1. Clone the Repository
```bash
git clone <repository-url>
cd hackathon-2-phase-III
```

### 2. Navigate to Backend Directory
```bash
cd backend
```

### 3. Create Virtual Environment
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

### 4. Install Dependencies
```bash
pip install -r requirements.txt
```

### 5. Environment Configuration
Create a `.env` file in the backend directory with the following variables:

```env
DATABASE_URL=postgresql://username:password@host:port/database_name
COHERE_API_KEY=your_cohere_api_key_here
BETTER_AUTH_SECRET=your_jwt_secret_here
BETTER_AUTH_URL=http://localhost:8000/api/auth  # Adjust as needed
```

### 6. Database Setup
Run database migrations to create the required tables:

```bash
alembic upgrade head
```

### 7. Run the Application
```bash
uvicorn src.main:app --reload --port 8000
```

The application will be accessible at `http://localhost:8000`.

## API Usage

### Authentication
All API requests require a valid JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Chat Endpoint
Send a message to the AI chatbot:

```
POST /api/{user_id}/chat
Content-Type: application/json
Authorization: Bearer <your-jwt-token>

{
  "conversation_id": "optional-existing-conversation-id",
  "message": "Add a task to schedule dentist appointment for Friday"
}
```

Response:
```json
{
  "conversation_id": "new-or-existing-conversation-id",
  "response": "I've added the task 'schedule dentist appointment' for this Friday.",
  "tool_calls": [
    {
      "name": "add_task",
      "arguments": {
        "user_id": "user-123",
        "title": "schedule dentist appointment",
        "description": "Schedule dentist appointment for Friday"
      }
    }
  ]
}
```

## Development

### Running Tests
```bash
pytest
```

### Running Linting
```bash
flake8 src/
black --check src/
```

### Creating New Migrations
```bash
alembic revision --autogenerate -m "Description of changes"
alembic upgrade head
```

## Troubleshooting

### Common Issues
1. **Database connection errors**: Verify your DATABASE_URL is correct and the database server is running
2. **Cohere API errors**: Ensure your COHERE_API_KEY is valid and has sufficient quota
3. **Authentication errors**: Confirm your JWT token is valid and hasn't expired

### Getting Help
- Check the API documentation at `/docs` when running locally
- Review the logs for detailed error information
- Consult the feature specifications in the `specs/` directory