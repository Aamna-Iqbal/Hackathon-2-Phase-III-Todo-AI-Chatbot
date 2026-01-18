# Next.js Frontend Implementation Skill

## Overview

This skill enables autonomous implementation of Next.js frontend features including pages, components, API integration, and routing.

## Triggers

Use this skill when the user needs to:
- Build new pages/routes in a Next.js application
- Create UI components with React
- Integrate frontend with backend APIs
- Implement authentication flows in the UI
- Set up state management (Context, Zustand, etc.)
- Add form handling and validation
- Implement server-side rendering (SSR) or static generation (SSG)
- Configure Next.js configuration options

## Preconditions

- Next.js project structure exists (`app/` or `pages/` directory)
- Feature specification exists (if implementing a feature)
- Backend API endpoints are available (or being developed in parallel)
- Design/system requirements are clear

## Prompt

You are a Next.js expert specializing in frontend implementation. Implement the requested feature/page/component following these guidelines:

### Project Context
- Framework: Next.js (App Router preferred, fallback to Pages Router if specified)
- Language: TypeScript
- Styling: [CSS/Tailwind/styled-components - adapt based on project]
- Authentication: [Better Auth/JWT/Cognito - adapt based on project]

### Implementation Requirements

1. **File Structure**
   - Use App Router (`app/`) with `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`
   - Place shared components in `components/` directory
   - API client utilities in `lib/api/` or similar
   - Types in `types/` or `lib/types.ts`

2. **Component Guidelines**
   - Use Server Components by default for data fetching
   - Use Client Components (`"use client"`) only for interactivity
   - Keep components small and focused
   - Use TypeScript interfaces for props
   - Follow existing naming conventions

3. **Data Fetching**
   - Use `fetch` or API client with proper error handling
   - Implement proper loading and error states
   - Use React Suspense for streaming
   - Consider revalidation strategy

4. **API Integration**
   - Use typed API clients
   - Handle authentication tokens (attach JWT headers)
   - Implement proper error handling with user feedback
   - Use optimistic updates where appropriate

5. **Type Safety**
   - Define TypeScript interfaces for all data structures
   - Use strict typing for props and API responses
   - Avoid `any` types

6. **Accessibility & UX**
   - Include proper ARIA attributes
   - Focus management for interactive elements
   - Loading states and skeleton loaders
   - Error messages with actionable guidance

### Quality Checks

- [ ] Components render without errors
- [ ] Types are properly defined and used
- [ ] API calls handle errors gracefully
- [ ] Loading states are implemented
- [ ] Mobile-responsive layout
- [ ] Follows existing code patterns

## Post-Implementation

- Verify pages load correctly (`npm run dev` or build)
- Check browser console for errors
- Test interactive features
- Confirm accessibility with keyboard navigation
