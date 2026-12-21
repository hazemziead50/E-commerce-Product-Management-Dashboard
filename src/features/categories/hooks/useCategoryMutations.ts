
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createLocalCategory,
  deleteLocalCategory,
  updateLocalCategory,
} from '../api/categories.mock.service';
import type {
  CreateCategoryPayload,
  UpdateCategoryPayload,
} from '../api/category.api.types';
import { categoryKeys } from './category.keys';

export function useCreateCategoryMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateCategoryPayload) =>
      createLocalCategory(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: categoryKeys.lists(),
      });
    },
  });
}

export function useUpdateCategoryMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateCategoryPayload;
    }) => updateLocalCategory(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: categoryKeys.lists(),
      });
    },
  });
}

export function useDeleteCategoryMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteLocalCategory(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: categoryKeys.lists(),
      });
    },
  });
}