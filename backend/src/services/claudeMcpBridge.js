import { createActivityLog, createTaskFromClaudeSync } from '../lib/supabaseAdmin.js';
export async function syncClaudeTask(input) {
  const result = await createTaskFromClaudeSync({ title: input.title || 'Synced Claude task', project_id: input.project_id || '', code_context: input.code_context || '' });
  if (result.task?.project_id) {
    await createActivityLog({ user_id: input.user_id ?? null, project_id: result.task.project_id, task_id: result.task.id, action: 'claude.sync_task', details: { title: result.task.title } });
  }
  return { provider: 'claude_mcp', status: 'synced', ...result };
}
