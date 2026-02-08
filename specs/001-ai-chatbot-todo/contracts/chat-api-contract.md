# API Contract: Chat Endpoint

## Endpoint: POST /api/{user_id}/chat

### Description
Main endpoint for the AI chatbot interaction. Accepts user messages and returns AI-generated responses with potential tool calls for task management operations.

### Path Parameters
- `user_id` (string, required): The unique identifier of the authenticated user

### Request Body
```json
{
  "conversation_id": "string (optional)",
  "message": "string (required)"
}
```

#### Fields
- `conversation_id`: Unique identifier for the conversation. If not provided, a new conversation will be initiated.
- `message`: The user's message/input to the AI assistant.

### Response
```json
{
  "conversation_id": "string",
  "response": "string",
  "tool_calls": [
    {
      "name": "string",
      "arguments": "object"
    }
  ]
}
```

#### Fields
- `conversation_id`: The identifier for the conversation (newly created if not provided in request).
- `response`: The AI-generated response to the user's message.
- `tool_calls`: Array of tools that the AI wants to execute (may be empty if no tools needed).

### Possible Tool Calls

#### Task Tools
1. `add_task`
   - Arguments: `{ "user_id": "string", "title": "string", "description": "string" }`
   
2. `list_tasks`
   - Arguments: `{ "user_id": "string", "status": "string" }` (status: "all", "pending", "completed")
   
3. `complete_task`
   - Arguments: `{ "user_id": "string", "task_id": "string" }`
   
4. `delete_task`
   - Arguments: `{ "user_id": "string", "task_id": "string" }`
   
5. `update_task`
   - Arguments: `{ "user_id": "string", "task_id": "string", "title": "string", "description": "string" }`

#### User Tools
1. `get_user_info`
   - Arguments: `{ "user_id": "string", "fields": ["string"] }` (fields: "email", "name", "description", "profile")

### Authentication
- JWT token required in Authorization header
- User ID in token must match the user_id in the path parameter
- All operations are validated to ensure user ownership

### Error Responses
- `401 Unauthorized`: Invalid or missing JWT token
- `403 Forbidden`: User ID in token doesn't match path parameter
- `404 Not Found`: Conversation ID not found (if provided)
- `422 Unprocessable Entity`: Invalid request body format
- `500 Internal Server Error`: Unexpected server error

### Example Request
```
POST /api/abc123xyz/chat
Authorization: Bearer <jwt_token>

{
  "message": "Add a task to buy groceries tomorrow"
}
```

### Example Response
```
{
  "conversation_id": "def456uvw",
  "response": "I've added the task 'buy groceries' for tomorrow.",
  "tool_calls": [
    {
      "name": "add_task",
      "arguments": {
        "user_id": "abc123xyz",
        "title": "buy groceries",
        "description": "Purchase groceries for tomorrow"
      }
    }
  ]
}
```