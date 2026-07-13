import { useAppContext } from '../context/AppContext';
import type { TaskStatus } from '../types';
const statuses: TaskStatus[] = ['todo', 'in_progress', 'review', 'done'];
export function TaskPipeline() {
  const { tasks, setTaskStatus } = useAppContext();
  return <section className="card"><div className="section-head"><div><h2>Task pipeline</h2><p>Progress work through to-do, in-progress, review, and done.</p></div></div><div className="pipeline-grid">{statuses.map(status => <div className="pipeline-column" key={status}><h3>{status.replace('_', ' ')}</h3><div className="stack-list">{tasks.filter(task => task.status === status).map(task => <article className="task-card" key={task.id}><strong>{task.title}</strong><p className="muted">{task.description ?? 'No description'}</p><div className="meta-row"><span className={`badge priority-${task.priority}`}>{task.priority}</span>{task.due_at ? <span className="badge neutral">{new Date(task.due_at).toLocaleString()}</span> : null}</div><select value={task.status} onChange={event => void setTaskStatus(task.id, event.target.value as TaskStatus)}>{statuses.map(option => <option key={option} value={option}>{option}</option>)}</select></article>)}</div></div>)}</div></section>;
}
