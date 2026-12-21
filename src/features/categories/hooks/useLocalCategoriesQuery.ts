import { useQuery } from '@tanstack/react-query';
import { listLocalCategories } from '../api/categories.mock.service';
import { categoryKeys } from './category.keys';

export function useLocalCategoriesQuery() {
  return useQuery({
    queryKey: categoryKeys.lists(),
    queryFn: listLocalCategories,
  });
}