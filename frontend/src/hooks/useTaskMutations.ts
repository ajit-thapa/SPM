import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTask, deleteTask, updateTask, updateTaskStatus } from '../lib/api';
export function useTaskMutations() {
  const queryClient = useQueryClient();
  const invalidate = () => Promise.all([queryClient.invalidateQueries({ queryKey: ['projects'] }), queryClient.invalidateQueries({ queryKey: ['tasks'] })]);
  const createMutation = useMutation({ mutationFn: createTask, onSuccess: invalidate });
  const updateMutation = useMutation({ mutationFn: ({ id, input }: { id: string; input: any }) => updateTask(id, input), onSuccess: invalidate });
  const statusMutation = useMutation({ mutationFn: ({ id, status }: { id: string; status: any }) => updateTaskStatus(id, status), onSuccess: invalidate });
  const deleteMutation = useMutation({ mutationFn: deleteTask, onSuccess: invalidate });
  return { createMutation, updateMutation, statusMutation, deleteMutation };
}
