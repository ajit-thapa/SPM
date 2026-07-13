import { z } from 'zod';
export const projectSchema = z.object({
  name: z.string().min(3, 'Project name must be at least 3 characters'),
  description: z.string().max(1000, 'Description is too long').optional().or(z.literal('')),
  status: z.enum(['planning', 'active', 'paused', 'completed']),
  color: z.string().regex(/^#([0-9a-fA-F]{6})$/, 'Color must be a hex value')
});
export const taskSchema = z.object({
  project_id: z.string().min(1, 'Project is required'),
  title: z.string().min(3, 'Task title must be at least 3 characters'),
  description: z.string().max(1000, 'Description is too long').optional().or(z.literal('')),
  priority: z.enum(['urgent', 'high', 'medium', 'low']),
  status: z.enum(['todo', 'in_progress', 'review', 'done']),
  due_at: z.string().optional().nullable()
});
