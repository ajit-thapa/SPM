# FlowPilot AI Integration Guide

## Unified architecture
- Gemini is used for higher-order planning and project breakdown.
- Ollama is used for private and local task updates.
- Claude Code connects through MCP for development-task synchronization.
- All AI routes go through backend APIs before any persistence happens.

## Implemented scaffolds
- `/api/ai/route` backend router
- Gemini service scaffold with tool definitions
- Ollama service scaffold with tool calling payload
- Claude MCP bridge and MCP server entry point
- Frontend AI command bar and Claude activity feed

## Suggested next implementation
1. Connect backend routes to Supabase server-side CRUD.
2. Add suggestion records with pending approval state.
3. Persist Claude sync events into activity logs.
4. Replace mock AI responses with live provider integration.
