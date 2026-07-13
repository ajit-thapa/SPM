import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createProject, deleteProject, updateProject } from '../lib/api';
export function useProjectMutations() {
  const queryClient = useQueryClient();
  const invalidate = () => Promise.all([queryClient.invalidateQueries({ queryKey: ['projects'] }), queryClient.invalidateQueries({ queryKey: ['tasks'] })]);
  const createMutation = useMutation({ mutationFn: createProject, onSuccess: invalidate });
  const updateMutation = useMutation({ mutationFn: ({ id, input }: { id: string; input: any }) => updateProject(id, input), onSuccess: invalidate });
  const deleteMutation = useMutation({ mutationFn: deleteProject, onSuccess: invalidate });
  return { createMutation, updateMutation, deleteMutation };
}
