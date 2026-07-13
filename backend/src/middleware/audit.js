import { createActivityLog } from '../lib/supabaseAdmin.js';

export async function writeAudit(userId, action, details = {}, projectId = null, taskId = null) {
  if (!userId) return null;
  return createActivityLog({ user_id: userId, project_id: projectId, task_id: taskId, action, details });
}
