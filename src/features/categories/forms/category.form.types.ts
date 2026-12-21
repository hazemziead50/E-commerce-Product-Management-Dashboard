
import type {
  CreateCategoryPayload,
  LocalCategory,
} from '../api/category.api.types';
import type {
  CategoryFormInput,
  CategoryFormOutput,
} from '../schemas/category.schema';

export type { CategoryFormInput, CategoryFormOutput };

export const EMPTY_CATEGORY_FORM_VALUES: CategoryFormInput = {
  name: '',
  slug: '',
  description: '',
  image: '',
};

export function mapCategoryToFormValues(
  category: LocalCategory
): CategoryFormInput {
  return {
    name: category.name,
    slug: category.slug,
    description: category.description,
    image: category.image,
  };
}

export function mapFormValuesToCategoryPayload(
  values: CategoryFormOutput
): CreateCategoryPayload {
  return {
    name: values.name,
    slug: values.slug,
    description: values.description,
    image: values.image,
  };
}