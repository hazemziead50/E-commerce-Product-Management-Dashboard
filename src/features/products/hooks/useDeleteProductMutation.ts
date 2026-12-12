
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteProduct } from '../api/products.api';
import { removeStoredProductVariants } from '../utils/productVariants.storage';
import { productKeys } from './products.keys';

export function useDeleteProductMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteProduct(id),
    onSuccess: async (_deletedProduct, deletedId) => {
      removeStoredProductVariants(deletedId);

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: productKeys.lists(),
        }),
        queryClient.invalidateQueries({
          queryKey: productKeys.detail(deletedId),
        }),
      ]);
    },
  });
}