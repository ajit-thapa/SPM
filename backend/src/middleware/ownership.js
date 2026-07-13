import { supabaseAdmin } from '../lib/supabaseAdmin.js';

function ensureAdmin() {
  if (!supabaseAdmin) throw new Error('Supabase admin client is not configured.');
}

export async function requireProjectOwner(projectId, userId) {
  ensureAdmin();
  const { data, error } = await supabaseAdmin.from('projects').select('id, user_id').eq('id', projectId).single();
  if (error) throw error;
  if (!data || data.user_id !== userId) {
    const err = new Error('Forbidden: project is not owned by this user.');
    err.statusCode = 403;
    throw err;
  }
  return data;
}

export async function requireTaskOwner(taskId, userId) {
  ensureAdmin();
  const { data, error } = await supabaseAdmin.from('tasks').select('id, project_id, projects!inner(id, user_id)').eq('id', taskId).single();
  if (error) throw error;
  const project = data?.projects;
  if (!data || !project || project.user_id !== userId) {
    const err = new Error('Forbidden: task is not owned by this user.');
    err.statusCode = 403;
    throw err;
  }
  return data;
}
