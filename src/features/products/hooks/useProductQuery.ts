// Get Single product details
import { useQuery } from '@tanstack/react-query';
import { getProductById } from '../api/products.api';
import { productKeys } from './products.keys';

//This hook checks the validity of the product ID coming from the link.
export function isValidProductId(id: number | null): id is number {
  return id !== null && Number.isInteger(id) && id > 0;
}

export function useProductQuery(id: number | null) {
  const isValid = isValidProductId(id);

  return useQuery({
    queryKey: productKeys.detail(isValid ? id : 0),
    queryFn: () => {
      if (!isValid) {
        throw new Error('Invalid product ID.');
      }
      return getProductById(id);
    },
    enabled: isValid,
  });
}