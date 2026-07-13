import { supabaseAdmin } from './supabaseAdmin.js';
export async function assertProjectOwnership(projectId, userId) {
  if (!supabaseAdmin) return { ok: true, mode: 'mock' };
  const { data, error } = await supabaseAdmin.from('projects').select('id, user_id').eq('id', projectId).single();
  if (error) throw error;
  if (!data || data.user_id !== userId) throw new Error('Forbidden project access');
  return { ok: true, mode: 'live' };
}
