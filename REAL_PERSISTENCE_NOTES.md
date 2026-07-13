# FlowPilot Stage 8 notes

## Included
- Supabase admin client scaffold using service role credentials
- Real task persistence path for approved AI plans
- Claude sync task persistence path
- Activity log persistence helper
- Gemini response parsing into task suggestions

## Environment required
- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY
- GEMINI_API_KEY (optional for live Gemini)
- OLLAMA_URL (optional for live Ollama)

## Next production steps
1. Add authenticated server-side user resolution instead of optional user_id payloads.
2. Validate project ownership before server-side inserts.
3. Replace mock sync events with database-driven broadcasts.
4. Add retry logic and provider health checks.
