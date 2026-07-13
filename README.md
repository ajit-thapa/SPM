# FlowPilot Full-Stack Starter


## Stage 2 added
- Supabase auth context and auth gate
- Sign-in and sign-up screen
- Live CRUD API layer for projects and tasks
- Realtime subscriptions for project/task refresh
- Task pipeline with status updates
- Auth profile auto-provision SQL trigger


## Stage 3 added
- Project creation form
- Task manager table with search, status filter, and priority filter
- Edit and delete task flows
- Project/task API update and delete actions
- Activity log migration scaffold


## Stage 4 added
- Zod validation for project and task forms
- TanStack Query dependencies and mutation hook scaffolds
- Project manager table with edit/delete support
- Password reset panel
- Better app-level error state handling


## Stage 5 added
- Confirmation modals for delete flows
- Activity logging helper and mutation hooks
- Manual reload view control
- Deployment panel and deployment guide
- Dashboard release notes panel


## Stage 6 added
- Backend LLM router pattern scaffold
- Gemini, Ollama, and Claude MCP integration stubs
- AI command center UI with local/cloud toggle
- Claude activity feed panel
- AI integration guide and backend package setup


## Stage 7 added
- Suggestion approval endpoint and suggestion record scaffold
- SSE live sync endpoint and frontend panel
- AI plan approval flow from dashboard
- Supabase suggestion migration scaffold
- Backend sync and suggestion routes


## Stage 8 added
- Real Supabase admin client scaffold
- Approved AI plan task persistence path
- Claude sync persistence path
- Activity log persistence helper
- Real persistence implementation notes


## Stage 9 added
- Backend bearer-token auth middleware
- Project ownership assertion before AI writes
- Provider health endpoint and UI panel
- Retry wrapper for provider calls
- Security and reliability notes


## Stage 10 added
- Auth middleware and x-user-id enforcement on protected routes
- Ownership checks for projects and tasks via Supabase
- Request logging and rate limiting middleware
- Activity logs for CRUD and AI actions
- Environment-strict Supabase admin behavior


## Stage 10 refreshed
- Helmet security headers added
- Ownership checks and strict Supabase admin behavior retained
- Request logging, rate limiting, and activity logging in place
- SSE connection now flushes and keeps alive cleanly


## Stage 11 added
- Real session auth using JWT bearer tokens
- Ownership middleware centralized for projects/tasks
- Audit middleware for CRUD and AI actions
- Helmet security headers and auth-required route protection
- GitHub continuation notes for the next stage
