import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Project, Task, TaskPriority } from '../types';
import { createProject as createProjectApi, createTask as createTaskApi, deleteProject, deleteTask, fetchProjects, fetchTasks, updateProject, updateTask, updateTaskStatus } from '../lib/api';
import { logActivity } from '../lib/activity';
import { mockProjects, mockTasks, mockUser } from '../lib/mockData';
import { useRealtimeData } from '../hooks/useRealtimeData';
import { supabase } from '../lib/supabase';
const AppContext = createContext<any>(undefined);
const useMockData = !import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL.includes('your-project');
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(useMockData ? mockProjects : []);
  const [tasks, setTasks] = useState<Task[]>(useMockData ? mockTasks : []);
  const [loading, setLoading] = useState(!useMockData);
  const [error, setError] = useState<string | null>(null);
  const actorId = useMockData ? mockUser.id : null;
  const writeActivity = async (action: string, details: Record<string, unknown>, projectId?: string | null, taskId?: string | null) => {
    if (useMockData) return;
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;
    try { await logActivity({ user_id: user.id, action, details, project_id: projectId, task_id: taskId }); } catch {}
  };
  const reload = useCallback(async () => {
    if (useMockData) return;
    setLoading(true); setError(null);
    try { const [projectRows, taskRows] = await Promise.all([fetchProjects(), fetchTasks()]); setProjects(projectRows); setTasks(taskRows); }
    catch (err: any) { setError(err.message ?? 'Failed to load data'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void reload(); }, [reload]);
  useRealtimeData(() => { void reload(); });
  const createProject = async (input: Omit<Project, 'id' | 'created_at' | 'user_id'>) => {
    if (useMockData) { setProjects(prev => [{ ...input, id: crypto.randomUUID(), user_id: actorId ?? mockUser.id, created_at: new Date().toISOString() }, ...prev]); return; }
    const created = await createProjectApi(input); setProjects(prev => [created, ...prev]); await writeActivity('project.created', { name: created.name }, created.id, null);
  };
  const updateProjectRecord = async (projectId: string, input: Partial<Project>) => {
    if (useMockData) { setProjects(prev => prev.map(project => project.id === projectId ? { ...project, ...input } : project)); return; }
    const updated = await updateProject(projectId, input); setProjects(prev => prev.map(project => project.id === projectId ? updated : project)); await writeActivity('project.updated', { fields: Object.keys(input) }, updated.id, null);
  };
  const removeProject = async (projectId: string) => {
    if (useMockData) { setProjects(prev => prev.filter(project => project.id != projectId)); setTasks(prev => prev.filter(task => task.project_id != projectId)); return; }
    await deleteProject(projectId); setProjects(prev => prev.filter(project => project.id != projectId)); setTasks(prev => prev.filter(task => task.project_id != projectId)); await writeActivity('project.deleted', { projectId }, projectId, null);
  };
  const createTask = async (input: Omit<Task, 'id' | 'created_at'>) => {
    if (useMockData) { setTasks(prev => [{ ...input, id: crypto.randomUUID(), created_at: new Date().toISOString() }, ...prev]); return; }
    const created = await createTaskApi(input); setTasks(prev => [created, ...prev]); await writeActivity('task.created', { title: created.title }, created.project_id, created.id);
  };
  const updateTaskRecord = async (taskId: string, input: Partial<Task>) => {
    if (useMockData) { setTasks(prev => prev.map(task => task.id === taskId ? { ...task, ...input } : task)); return; }
    const updated = await updateTask(taskId, input); setTasks(prev => prev.map(task => task.id === taskId ? updated : task)); await writeActivity('task.updated', { fields: Object.keys(input) }, updated.project_id, updated.id);
  };
  const setTaskStatus = async (taskId: string, status: Task['status']) => {
    if (useMockData) { setTasks(prev => prev.map(task => task.id === taskId ? { ...task, status, completed_at: status === 'done' ? new Date().toISOString() : null } : task)); return; }
    const updated = await updateTaskStatus(taskId, status); setTasks(prev => prev.map(task => task.id === taskId ? updated : task)); await writeActivity('task.status_changed', { status }, updated.project_id, updated.id);
  };
  const removeTask = async (taskId: string) => {
    if (useMockData) { setTasks(prev => prev.filter(task => task.id != taskId)); return; }
    const existing = tasks.find(task => task.id === taskId); await deleteTask(taskId); setTasks(prev => prev.filter(task => task.id != taskId)); await writeActivity('task.deleted', { taskId }, existing?.project_id ?? null, taskId);
  };
  const generateTaskSuggestions = (prompt: string, projectName: string, priority: TaskPriority) => { const parts = prompt.split(/,|and/i).map(part => part.trim()).filter(Boolean).slice(0, 5); if (!parts.length) return [`${projectName}: clarify scope (${priority})`, `${projectName}: define acceptance criteria (${priority})`]; return parts.map((part, index) => `${index + 1}. ${projectName}: ${part} (${priority})`); };
  const value = useMemo(() => ({ currentUserName: mockUser.full_name, projects, tasks, loading, error, useMockData, reload, createProject, updateProjectRecord, removeProject, createTask, updateTaskRecord, setTaskStatus, removeTask, generateTaskSuggestions }), [projects, tasks, loading, error, reload]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useAppContext() { const context = useContext(AppContext); if (!context) throw new Error('useAppContext must be used within AppProvider'); return context; }
