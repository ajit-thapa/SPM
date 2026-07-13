export async function queryOllama(input) {
  if (!process.env.OLLAMA_URL) return { provider: 'ollama', mode: 'mock', result: 'Updated 3 tasks locally.' };
  const response = await fetch(`${process.env.OLLAMA_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: process.env.OLLAMA_MODEL || 'qwen2.5:7b', messages: [{ role: 'system', content: 'You are a task manager assistant. Use tools responsibly.' }, { role: 'user', content: input.message }], tools: [{ type: 'function', function: { name: 'update_task_priority', description: 'Change task priority', parameters: { type: 'object', properties: { task_id: { type: 'string' }, new_priority: { type: 'string', enum: ['low','medium','high','urgent'] } } } } }], stream: false })
  });
  const data = await response.json();
  return { provider: 'ollama', mode: 'live', data };
}
