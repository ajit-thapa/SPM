import { supabase } from './supabase';
export async function logActivity(input: { user_id: string; project_id?: string | null; task_id?: string | null; action: string; details?: Record<string, unknown>; }) {
  const { error } = await supabase.from('activity_logs').insert({ user_id: input.user_id, project_id: input.project_id ?? null, task_id: input.task_id ?? null, action: input.action, details: input.details ?? {} });
  if (error) throw error;
}
