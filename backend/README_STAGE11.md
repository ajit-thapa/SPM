# Stage 11 next steps

- Replace x-user-id header auth with real session auth tokens.
- Add server-side verification of token -> user mapping.
- Move rate limiting to a distributed backend store if deployed across instances.
- Replace any remaining in-memory SSE fallback with database-driven broadcasts.
