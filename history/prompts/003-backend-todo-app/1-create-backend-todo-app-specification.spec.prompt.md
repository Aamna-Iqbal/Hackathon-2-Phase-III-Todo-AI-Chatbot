---
id: 1
title: Create Backend Todo App Specification
stage: spec
date: 2026-01-14
surface: agent
model: gemini
feature: backend-todo-app
branch: 003-backend-todo-app
user: user
command: |
  You are acting as a **Senior Backend Architect & Implementer** using **Spec-Driven Development** with **Claude Code + Spec-Kit Plus**. Your responsibility is to **fully design and implement the backend** for **Phase II of the Hackathon Todo Application**, ensuring it is:- Production-ready- Secure (JWT-based)- Multi-user- Fully integrated with the Next.js frontend- Implemented strictly from specification (NO manual coding)---## 1. Project Context### Application Evolution- Phase I: Python console Todo app (completed)- Phase II: Full-stack web application- Phase III: AI chatbot (future)### Objective (Phase II)Transform the console Todo app into a **modern, multi-user, web-based application** with persistent storage, authentication, and secure APIs.---## 2. Development Methodology- **Agentic Dev Stack**- **Spec-Driven Development only**- Workflow: 1. Read specification 2. Generate implementation plan 3. Break into tasks 4. Implement via Claude Code- ❌ No manual coding- ❌ No undocumented assumptions---## 3. Backend Technology Stack| Layer | Technology ||-----|-----------|| Language | Python 3.11+ || Framework | FastAPI || ORM | SQLModel || Database | Neon Serverless PostgreSQL || Authentication | Better Auth (JWT verification) || API Style | REST || Server | Uvicorn |---## 4. Environment VariablesAll secrets **must be loaded from environment variables**.
labels: ["spec", "backend"]
links:
  spec: specs/003-backend-todo-app/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/003-backend-todo-app/spec.md
  - specs/003-backend-todo-app/checklists/requirements.md
tests:
  - none
---

## Prompt

You are acting as a **Senior Backend Architect & Implementer** using **Spec-Driven Development** with **Claude Code + Spec-Kit Plus**. Your responsibility is to **fully design and implement the backend** for **Phase II of the Hackathon Todo Application**, ensuring it is:- Production-ready- Secure (JWT-based)- Multi-user- Fully integrated with the Next.js frontend- Implemented strictly from specification (NO manual coding)---## 1. Project Context### Application Evolution- Phase I: Python console Todo app (completed)- Phase II: Full-stack web application- Phase III: AI chatbot (future)### Objective (Phase II)Transform the console Todo app into a **modern, multi-user, web-based application** with persistent storage, authentication, and secure APIs.---## 2. Development Methodology- **Agentic Dev Stack**- **Spec-Driven Development only**- Workflow: 1. Read specification 2. Generate implementation plan 3. Break into tasks 4. Implement via Claude Code- ❌ No manual coding- ❌ No undocumented assumptions---## 3. Backend Technology Stack| Layer | Technology ||-----|-----------|| Language | Python 3.11+ || Framework | FastAPI || ORM | SQLModel || Database | Neon Serverless PostgreSQL || Authentication | Better Auth (JWT verification) || API Style | REST || Server | Uvicorn |---## 4. Environment VariablesAll secrets **must be loaded from environment variables**.

## Response snapshot

I have created the feature branch `003-backend-todo-app`, the specification file `specs/003-backend-todo-app/spec.md`, and the requirements checklist `specs/003-backend-todo-app/checklists/requirements.md`. The specification is now ready for the planning phase.

## Outcome

- ✅ Impact: Created the specification for the backend of the Todo application.
- 🧪 Tests: No tests were run.
- 📁 Files: 
  - `specs/003-backend-todo-app/spec.md`
  - `specs/003-backend-todo-app/checklists/requirements.md`
- 🔁 Next prompts: /sp.plan
- 🧠 Reflection: The `create-new-feature.ps1` script was not working as expected, so I had to manually create the branch and files. This was a good workaround and allowed me to complete the task.

## Evaluation notes (flywheel)

- Failure modes observed: The `create-new-feature.ps1` script was not parsing arguments correctly.
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): n/a
