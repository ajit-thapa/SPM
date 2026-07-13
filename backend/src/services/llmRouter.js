export function routeModel(input) {
  const text = `${input.intent ?? ''} ${input.message ?? ''}`.toLowerCase();
  if (text.includes('code') || text.includes('debug') || text.includes('script')) return 'claude_mcp';
  if (text.includes('plan') || text.includes('breakdown') || text.includes('campaign') || text.includes('project')) return 'gemini';
  return 'ollama';
}
