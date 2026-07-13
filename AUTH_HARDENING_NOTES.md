# FlowPilot Stage 10 – Auth and Operational Hardening

## Auth coverage
- All project, task, suggestion, and AI routes now require an authenticated user via x-user-id header.
- attachUserIfPresent middleware allows optional user context for sync routes and logging.

## Ownership enforcement
- Project create routes set user_id explicitly.
- Project update/delete routes check project ownership via Supabase before applying changes.
- Task create/update/delete routes check ownership via task -> project join.

## Operational hardening
- Request logging middleware with optional JSON or plain-text output.
- Rate limiter middleware with window and max controls.
- Activity logs written for CRUD and AI routing actions when a user is present.

## Environment strictness
- Supabase admin client now throws if not configured, causing 500s instead of silent mock writes.
- AI and CRUD routes surface clear error messages when core environment variables are missing.
