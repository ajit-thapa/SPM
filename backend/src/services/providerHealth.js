export async function checkProviderHealth() {
  return {
    gemini: { ok: Boolean(process.env.GEMINI_API_KEY), mode: process.env.GEMINI_API_KEY ? 'configured' : 'missing_key' },
    ollama: { ok: Boolean(process.env.OLLAMA_URL), mode: process.env.OLLAMA_URL ? 'configured' : 'missing_url' },
    claude_mcp: { ok: true, mode: 'local_bridge' },
    supabase: { ok: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY), mode: process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY ? 'configured' : 'missing_keys' }
  };
}
