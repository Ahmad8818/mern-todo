import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { todoApi } from '../api/todoApi';

export const todoKeys = {
  all: ['todos'],
  list: (params) => ['todos', 'list', params],
  detail: (id) => ['todos', 'detail', id],
};

export function useTodosList(params) {
  return useQuery({
    queryKey: todoKeys.list(params),
    queryFn: () => todoApi.list(params),
    keepPreviousData: true,
  });
}

export function useCreateTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: todoApi.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: todoKeys.all });
      toast.success('Todo created');
    },
  });
}

export function useUpdateTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => todoApi.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: todoKeys.all });
      toast.success('Todo updated');
    },
  });
}

export function usePatchTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => todoApi.patch(id, data),
    onMutate: async ({ id, data }) => {
      await qc.cancelQueries({ queryKey: todoKeys.all });
      const previous = qc.getQueriesData({ queryKey: todoKeys.all });
      qc.setQueriesData({ queryKey: todoKeys.all }, (old) => {
        if (!old?.data) return old;
        return { ...old, data: old.data.map((t) => (t._id === id ? { ...t, ...data } : t)) };
      });
      return { previous };
    },
    onError: (_e, _v, ctx) => {
      ctx?.previous?.forEach(([key, val]) => qc.setQueryData(key, val));
    },
    onSettled: () => qc.invalidateQueries({ queryKey: todoKeys.all }),
  });
}

export function useDeleteTodo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: todoApi.remove,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: todoKeys.all });
      toast.success('Todo deleted');
    },
  });
}
