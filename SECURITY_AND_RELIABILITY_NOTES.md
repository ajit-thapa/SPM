# FlowPilot Stage 9 notes

## Included
- Bearer-token middleware for backend AI routes
- Project ownership assertion helper
- Provider health route for runtime readiness
- Retry wrapper for provider calls

## Remaining work
1. Add server-issued session or JWT verification for all write routes, not only AI routes.
2. Replace permissive mock paths with strict failure behavior in production.
3. Move SSE events to real database-driven broadcasts.
4. Add structured logging and rate limiting.
