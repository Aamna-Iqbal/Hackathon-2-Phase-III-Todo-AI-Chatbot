# Tasks: AI-Powered Todo Chatbot

**Input**: Design documents from `/specs/001-ai-chatbot-todo/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- **Web app**: `backend/src/`, `frontend/src/`
- **Mobile**: `api/src/`, `ios/src/` or `android/src/`
- Paths shown below assume single project - adjust based on plan.md structure

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create backend directory structure per implementation plan
- [X] T002 Initialize Python project with FastAPI, SQLModel, Neon PostgreSQL dependencies in requirements.txt
- [X] T003 [P] Configure pytest for testing in pyproject.toml

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

Examples of foundational tasks (adjust based on your project):

- [X] T004 Set up database models (User, Task, Conversation, Message) in backend/src/models/
- [X] T005 [P] Configure database connection and configuration in backend/src/core/config.py
- [X] T006 [P] Set up database service in backend/src/services/database.py
- [X] T007 Create initial database migration with Alembic
- [X] T008 Implement JWT authentication service in backend/src/services/auth.py
- [X] T009 Create JWT token validation dependency in backend/src/api/deps.py
- [X] T010 Set up application configuration in backend/src/core/config.py

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Natural Language Task Management (Priority: P1) 🎯 MVP

**Goal**: Enable users to manage tasks using natural language through the AI chatbot

**Independent Test**: The system can accept natural language input like "Add a task to buy groceries tomorrow" and correctly create a task with title "buy groceries", due date set to tomorrow, and return confirmation to the user.

### Tests for User Story 1 (OPTIONAL - only if tests requested) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T011 [P] [US1] Contract test for chat endpoint in backend/tests/contract/test_chat.py
- [ ] T012 [P] [US1] Integration test for natural language task creation in backend/tests/integration/test_task_creation.py

### Implementation for User Story 1

- [X] T013 [P] [US1] Create Task model in backend/src/models/task.py
- [X] T014 [P] [US1] Create Conversation model in backend/src/models/conversation.py
- [X] T015 [P] [US1] Create Message model in backend/src/models/message.py
- [X] T016 [P] [US1] Create User model in backend/src/models/user.py
- [X] T017 [US1] Implement MCP tools for task management in backend/src/services/mcp_tools.py
- [X] T018 [US1] Implement Cohere API integration in backend/src/services/ai_agent.py
- [X] T019 [US1] Implement Router Agent with delegation logic in backend/src/services/ai_agent.py
- [X] T020 [US1] Implement Task Agent in backend/src/services/ai_agent.py
- [X] T021 [US1] Create chat endpoint in backend/src/api/chat_routes.py
- [X] T022 [US1] Add conversation history loading to chat endpoint in backend/src/api/chat_routes.py
- [X] T023 [US1] Add message saving and retrieval to chat endpoint in backend/src/api/chat_routes.py
- [X] T024 [US1] Integrate AI agent with tool calling into chat flow in backend/src/api/chat_routes.py
- [X] T025 [US1] Add input validation to chat endpoint in backend/src/api/chat_routes.py
- [X] T026 [US1] Add error handling to chat endpoint in backend/src/api/chat_routes.py

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Personalized AI Assistant (Priority: P2)

**Goal**: Enhance the AI assistant to understand user preferences and context for more personalized task management

**Independent Test**: The system can remember user preferences and use contextual information to improve task management, such as suggesting optimal times for recurring tasks based on past behavior.

### Tests for User Story 2 (OPTIONAL - only if tests requested) ⚠️

- [ ] T027 [P] [US2] Contract test for user profile endpoint in backend/tests/contract/test_profile.py
- [ ] T028 [P] [US2] Integration test for personalized task suggestions in backend/tests/integration/test_personalization.py

### Implementation for User Story 2

- [X] T029 [P] [US2] Enhance User model with profile_json field in backend/src/models/user.py
- [X] T030 [US2] Implement user profile management endpoints in backend/src/api/auth_routes.py
- [X] T031 [US2] Enhance User Agent with personalization logic in backend/src/services/ai_agent.py
- [X] T032 [US2] Update chat endpoint to incorporate user preferences in backend/src/api/chat_routes.py

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Secure User Profile Management (Priority: P3)

**Goal**: Ensure secure storage and management of user profile information with proper authentication

**Independent Test**: The system properly authenticates users via JWT tokens and only allows access to their own profile information and tasks, with no cross-user data leakage.

### Tests for User Story 3 (OPTIONAL - only if tests requested) ⚠️

- [ ] T033 [P] [US3] Contract test for authentication endpoints in backend/tests/contract/test_auth.py
- [ ] T034 [P] [US3] Integration test for user data isolation in backend/tests/integration/test_security.py

### Implementation for User Story 3

- [X] T035 [P] [US3] Enhance authentication service with user profile validation in backend/src/services/auth.py
- [X] T036 [US3] Implement user data ownership validation in backend/src/services/mcp_tools.py
- [X] T037 [US3] Add security audit for cross-user data access prevention in backend/src/services/database.py
- [X] T038 [US3] Update all endpoints to enforce user data isolation in backend/src/api/chat_routes.py

**Checkpoint**: All user stories should now be independently functional

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T039 [P] Documentation updates in backend/docs/
- [X] T040 Code cleanup and refactoring
- [X] T041 Performance optimization across all stories
- [X] T042 [P] Additional unit tests (if requested) in backend/tests/unit/
- [X] T043 Security hardening
- [X] T044 Run quickstart.md validation

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Tests (if included) MUST be written and FAIL before implementation
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All tests for a user story marked [P] can run in parallel
- Models within a story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together (if tests requested):
Task: "Contract test for chat endpoint in backend/tests/contract/test_chat.py"
Task: "Integration test for natural language task creation in backend/tests/integration/test_task_creation.py"

# Launch all models for User Story 1 together:
Task: "Create Task model in backend/src/models/task.py"
Task: "Create Conversation model in backend/src/models/conversation.py"
Task: "Create Message model in backend/src/models/message.py"
Task: "Create User model in backend/src/models/user.py"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence