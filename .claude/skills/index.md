# Skills Index

This file registers all available skills for Claude Code.

## Registered Skills

| Skill | File | Description |
|-------|------|-------------|
| Next.js | `nextjs/skills.md` | Frontend implementation with Next.js (App Router, components, API integration, authentication) |
| FastAPI | `backend/fastapi.md` | Backend API development with FastAPI (endpoints, models, authentication, database) |

## Adding a New Skill

1. Create a folder in `.claude/skills/<skill-name>/`
2. Add `skills.md` with the skill prompt
3. Update this index file with the new skill

## Skill Structure

Each skill should include:
- **Overview** - What the skill does
- **Triggers** - When to use the skill
- **Preconditions** - Requirements before implementation
- **Detailed Prompt** - Instructions for the agent
- **Quality Checks** - Verification items
- **Post-Implementation** - Follow-up steps
