<!--
Sync Impact Report:
Version change: N/A -> 1.0.0
Modified principles: None (new constitution)
Added sections: All sections (new constitution)
Removed sections: None
Templates requiring updates: N/A (first version)
Follow-up TODOs: RATIFICATION_DATE needs to be set to actual ratification date
-->
# Full-Stack Todo AI Chatbot (Phase III) Constitution

## Core Principles

### Purpose
Stateless FastAPI backend + AI chatbot for natural-language task management & user profile info.

### AI & Model
Reasoning: OpenAI Agents SDK style (Router Agent → Task Agent / User Agent); Inference: Cohere API only; Key: COHERE_API_KEY from env (dev paste option allowed); Model-agnostic at tool/API layer

### Stateless Rule
No in-memory state; All state (tasks, messages, conversations, profile) in Neon PostgreSQL; Restart-safe

### Authentication
Better Auth → JWT required; user_id from verified token (never trust client); Profile: email, name, description, profile_json

### Agent Rules
Router Agent delegates to Task Agent or User Agent; Agents reason only — no direct DB access; All actions via MCP tools; Chain tools when needed; Return friendly, confirmatory text

### MCP Tools
Task: add_task(user_id, title, description?), list_tasks(user_id, status? "all"|"pending"|"completed"), complete_task(user_id, task_id), delete_task(user_id, task_id), update_task(user_id, task_id, title?, description?); User: get_user_info(user_id, fields? ["email","name","description","profile"])

## Chat Endpoint
POST /api/{user_id}/chat; Body: { conversation_id?, message }; → load history → run Router Agent → invoke tools → save messages → return {conversation_id, response, tool_calls?}

## Database Models
Task: user_id, id, title, description, completed, created_at, updated_at; Conversation: user_id, id, created_at, updated_at; Message: user_id, id, conversation_id, role, content, created_at; User: id, email, name, description, profile_json

## Governance
Security & Errors: Validate user_id ownership in every tool; Polite error messages only; No cross-user leakage; Input validation everywhere; Spec Discipline: This constitution overrides all else; Update specs before changing behavior

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): Original adoption date unknown | **Last Amended**: 2026-02-05
