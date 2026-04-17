import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@services/api';
import type { ShoppingList } from '@types/index';

// ─── Query keys ──────────────────────────────────────────────────────────────
export const LIST_KEYS = {
  all:    ['lists'] as const,
  active: ['lists', 'active'] as const,
  detail: (id: string) => ['lists', id] as const,
};

// ─── Queries ─────────────────────────────────────────────────────────────────
export function useLists() {
  return useQuery({
    queryKey: LIST_KEYS.active,
    queryFn: async () => {
      const { data } = await api.get<{ data: ShoppingList[] }>('/lists');
      return data.data;
    },
  });
}

export function useList(id: string) {
  return useQuery({
    queryKey: LIST_KEYS.detail(id),
    queryFn: async () => {
      const { data } = await api.get<{ data: ShoppingList }>(`/lists/${id}`);
      return data.data;
    },
    enabled: Boolean(id),
  });
}

// ─── Mutations ───────────────────────────────────────────────────────────────
export function useCreateList() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Pick<ShoppingList, 'name' | 'estimatedDate' | 'isTemplate'>) => {
      const { data } = await api.post<{ data: ShoppingList }>('/lists', payload);
      return data.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: LIST_KEYS.all });
    },
  });
}

export function useDeleteList() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/lists/${id}`);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: LIST_KEYS.all });
    },
  });
}

export function useArchiveList() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await api.patch<{ data: ShoppingList }>(`/lists/${id}/archive`);
      return data.data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: LIST_KEYS.all });
    },
  });
}
