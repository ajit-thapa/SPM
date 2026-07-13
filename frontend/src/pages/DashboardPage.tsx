import { useEffect } from 'react';
import { AiCommandCenter } from '../components/AiCommandCenter';
import { AnalyticsPanel } from '../components/AnalyticsPanel';
import { ClaudeActivityFeed } from '../components/ClaudeActivityFeed';
import { DeploymentPanel } from '../components/DeploymentPanel';
import { KpiCard } from '../components/KpiCard';
import { LiveSyncPanel } from '../components/LiveSyncPanel';
import { PasswordResetPanel } from '../components/PasswordResetPanel';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectForm } from '../components/ProjectForm';
import { ProjectManagerTable } from '../components/ProjectManagerTable';
import { ProviderHealthPanel } from '../components/ProviderHealthPanel';
import { ReloadBar } from '../components/ReloadBar';
import { TaskForm } from '../components/TaskForm';
import { TaskManagerTable } from '../components/TaskManagerTable';
import { TaskPipeline } from '../components/TaskPipeline';
import { useAppContext } from '../context/AppContext';
import { useMetrics } from '../hooks/useMetrics';
import { useReloadSignal } from '../hooks/useReloadSignal';
export function DashboardPage() {
  const { projects, tasks, loading, useMockData, error, reload } = useAppContext();
  const metrics = useMetrics();
  const { reloadToken, reloadView } = useReloadSignal();
  useEffect(() => { void reload(); }, [reloadToken]);
  return <div className="page-stack"><section className="hero-block"><div><h2>Project and task workspace</h2><p>Manage multiple projects, smart task creation, due dates, ownership, analytics, AI routing, live sync, and operational follow-up in one interface.</p></div><div className="hero-status">{useMockData ? 'Mock mode' : 'Supabase live'}{loading ? ' · Syncing…' : ''}</div></section><ReloadBar onReload={reloadView} />{error ? <div className="notice">{error}</div> : null}<section className="kpi-grid"><KpiCard label="Projects" value={metrics.totalProjects} meta="Scoped to current user" /><KpiCard label="Tasks" value={metrics.totalTasks} meta="Across all active projects" /><KpiCard label="Completed" value={`${metrics.completionRate}%`} meta={`${metrics.completedTasks} finished tasks`} /><KpiCard label="Overdue" value={metrics.overdueTasks} meta="Needs immediate follow-up" /></section><section className="ai-grid"><AiCommandCenter /><ClaudeActivityFeed /></section><section className="content-grid"><LiveSyncPanel /><ProviderHealthPanel /></section><section className="content-grid"><article className="card"><div className="section-head"><h2>Projects</h2></div><div className="stack-list">{projects.map(project => <ProjectCard key={project.id} project={project} tasks={tasks.filter(task => task.project_id === project.id)} />)}</div></article><TaskForm /></section><section className="content-grid"><ProjectForm /><AnalyticsPanel /></section><section className="content-grid"><ProjectManagerTable /><PasswordResetPanel /></section><section className="content-grid"><DeploymentPanel /><article className="card stretch-card"><div className="section-head"><div><h2>Reliability notes</h2><p>Stage 9 adds backend auth enforcement, project ownership checks, provider health reporting, and retry wrappers.</p></div></div><div className="deploy-list"><div className="code-note">AI routes now expect authenticated user context.</div><div className="code-note">Approved AI writes validate project ownership before task creation.</div><div className="code-note">Provider health endpoints expose runtime readiness for key services.</div></div></article></section><TaskPipeline /><TaskManagerTable /></div>; }
