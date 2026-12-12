import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateProduct } from '../api/products.api';
import type { UpdateProductPayload } from '../api/products.api.types';
import { productKeys } from './products.keys';

export interface UpdateProductVariables {
  readonly id: number;
  readonly payload: UpdateProductPayload;
}

export function useUpdateProductMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: UpdateProductVariables) =>
      updateProduct(id, payload),
    onSuccess: async (_updatedProduct, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: productKeys.lists(),
        }),
        queryClient.invalidateQueries({
          queryKey: productKeys.detail(variables.id),
        }),
      ]);
    },
  })};