# Data Model: AI-Powered Todo Chatbot

## Entity: User
**Description**: Represents a registered user of the system

**Fields**:
- `id` (UUID/str): Unique identifier for the user (primary key)
- `email` (str): User's email address (unique, indexed)
- `name` (str): User's display name
- `description` (str, optional): Brief description about the user
- `profile_json` (JSON, optional): Additional profile information stored as JSON
- `created_at` (DateTime): Timestamp when the user account was created
- `updated_at` (DateTime): Timestamp when the user account was last updated

**Validation Rules**:
- Email must be a valid email format
- Name must be 1-100 characters
- Email must be unique across all users

## Entity: Task
**Description**: Represents a user's task to be completed

**Fields**:
- `user_id` (UUID/str): Foreign key linking to the User (indexed)
- `id` (UUID/str): Unique identifier for the task (primary key)
- `title` (str): Title of the task
- `description` (str, optional): Detailed description of the task
- `completed` (bool): Status indicating if the task is completed (default: False)
- `created_at` (DateTime): Timestamp when the task was created
- `updated_at` (DateTime): Timestamp when the task was last updated

**Validation Rules**:
- Title must be 1-200 characters
- user_id must reference an existing user
- Only the owner can modify the task

**State Transitions**:
- Pending → Completed (when task is marked as done)
- Completed → Pending (when task is reopened)

## Entity: Conversation
**Description**: Groups related messages between a user and the AI assistant

**Fields**:
- `user_id` (UUID/str): Foreign key linking to the User (indexed)
- `id` (UUID/str): Unique identifier for the conversation (primary key)
- `created_at` (DateTime): Timestamp when the conversation was started
- `updated_at` (DateTime): Timestamp when the conversation was last updated

**Validation Rules**:
- user_id must reference an existing user
- Only the owner can access the conversation

## Entity: Message
**Description**: Individual exchanges in a conversation between user and AI assistant

**Fields**:
- `user_id` (UUID/str): Foreign key linking to the User (indexed)
- `id` (UUID/str): Unique identifier for the message (primary key)
- `conversation_id` (UUID/str): Foreign key linking to the Conversation (indexed)
- `role` (str): Role of the message sender ('user' or 'assistant')
- `content` (str): Content of the message
- `created_at` (DateTime): Timestamp when the message was created

**Validation Rules**:
- user_id must reference an existing user
- conversation_id must reference an existing conversation
- user_id must match the conversation's user_id
- role must be either 'user' or 'assistant'
- Only the owner can access the messages in a conversation

## Relationships:
- User (1) → Task (*): One user can have many tasks
- User (1) → Conversation (*) : One user can have many conversations
- User (1) → Message (*) : One user can have many messages
- Conversation (1) → Message (*) : One conversation can have many messages