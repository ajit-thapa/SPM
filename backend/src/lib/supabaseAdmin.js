import { createClient } from '@supabase/supabase-js';
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const supabaseAdmin = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
function assertSupabase() { if (!supabaseAdmin) throw new Error('Supabase admin client is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.'); }
export async function createSuggestionRecord(payload) { assertSupabase(); const { data, error } = await supabaseAdmin.from('suggestions').insert(payload).select().single(); if (error) throw error; return { ok: true, mode: 'live', suggestion: data }; }
export async function createTasksFromPlan(projectId, tasks) { assertSupabase(); const rows = tasks.map(task => ({ project_id: projectId, title: task.title, description: task.description ?? null, priority: task.priority ?? 'medium', status: 'todo', due_at: task.due_date ?? null })); const { data, error } = await supabaseAdmin.from('tasks').insert(rows).select(); if (error) throw error; return data; }
export async function createTaskFromClaudeSync(payload) { assertSupabase(); const { data, error } = await supabaseAdmin.from('tasks').insert({ project_id: payload.project_id, title: payload.title, description: payload.code_context ?? '', priority: 'medium', status: 'todo' }).select().single(); if (error) throw error; return { ok: true, mode: 'live', task: data }; }
export async function createActivityLog(payload) { assertSupabase(); const { data, error } = await supabaseAdmin.from('activity_logs').insert(payload).select().single(); if (error) throw error; return { ok: true, mode: 'live', activity: data }; }
