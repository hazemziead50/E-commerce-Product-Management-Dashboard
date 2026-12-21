
import { useEffect, useMemo } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { LocalCategory } from '../api/category.api.types';
import {
  EMPTY_CATEGORY_FORM_VALUES,
  mapCategoryToFormValues,
  type CategoryFormInput,
  type CategoryFormOutput,
} from '../forms/category.form.types';
import { createCategorySchema } from '../schemas/category.schema';

interface CategoryFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingCategory: LocalCategory | null;
  existingCategories: readonly LocalCategory[];
  onSubmit: (values: CategoryFormOutput) => Promise<void>;
  isSubmitting?: boolean;
  submitError?: string | null;
}

export function CategoryFormDialog({
  open,
  onOpenChange,
  editingCategory,
  existingCategories,
  onSubmit,
  isSubmitting = false,
  submitError = null,
}: CategoryFormDialogProps) {
  const isEditMode = editingCategory !== null;

  // Exclude the slug of the category currently being edited from the duplication check
  const takenSlugs = useMemo(
    () =>
      existingCategories
        .filter((cat) => cat.id !== editingCategory?.id)
        .map((cat) => cat.slug),
    [existingCategories, editingCategory?.id]
  );

  // Re-render hapend when a dependency changes.
  const schema = useMemo(
    () => createCategorySchema(takenSlugs),
    [takenSlugs]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryFormInput, unknown, CategoryFormOutput>({
    resolver: zodResolver(schema),
    defaultValues: EMPTY_CATEGORY_FORM_VALUES,
  });

   // Populate the form in edit mode, or clear it in create mode
  useEffect(() => {
    if (!open) return;

    if (editingCategory) {
      reset(mapCategoryToFormValues(editingCategory));
    } else {
      reset(EMPTY_CATEGORY_FORM_VALUES);
    }
  }, [open, editingCategory, reset]);

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isSubmitting) {
          onOpenChange(nextOpen);
        }
      }}
    >
      <DialogContent className="bg-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-slate-900">
            {isEditMode ? 'Edit Category' : 'Add Category'}
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            {isEditMode
              ? 'Update the category details below and save your changes.'
              : 'Create a new product category for your local store catalog.'}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(async (validatedValues) => {
            await onSubmit(validatedValues);
          })}
          noValidate
          className="space-y-4 pt-1"
        >
          {submitError && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700"
            >
              {submitError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Category Name */}
            <div className="space-y-1.5">
              <Label htmlFor="category-name" className="text-slate-700">
                Category Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="category-name"
                type="text"
                placeholder="e.g., Wireless Headphones"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? 'category-name-error' : undefined
                }
                disabled={isSubmitting}
                {...register('name')}
              />
              {errors.name?.message && (
                <p id="category-name-error" className="text-xs text-red-600">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Slug */}
            <div className="space-y-1.5">
              <Label htmlFor="category-slug" className="text-slate-700">
                Slug <span className="text-red-500">*</span>
              </Label>
              <Input
                id="category-slug"
                type="text"
                placeholder="e.g., wireless-headphones"
                aria-invalid={Boolean(errors.slug)}
                aria-describedby={
                  errors.slug ? 'category-slug-error' : undefined
                }
                disabled={isSubmitting}
                {...register('slug')}
              />
              {errors.slug?.message && (
                <p id="category-slug-error" className="text-xs text-red-600">
                  {errors.slug.message}
                </p>
              )}
            </div>
          </div>

          {/* Image URL */}
          <div className="space-y-1.5">
            <Label htmlFor="category-image" className="text-slate-700">
              Category Image URL <span className="text-red-500">*</span>
            </Label>
            <Input
              id="category-image"
              type="url"
              placeholder="https://example.com/images/category.jpg"
              aria-invalid={Boolean(errors.image)}
              aria-describedby={
                errors.image ? 'category-image-error' : undefined
              }
              disabled={isSubmitting}
              {...register('image')}
            />
            {errors.image?.message && (
              <p id="category-image-error" className="text-xs text-red-600">
                {errors.image.message}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="category-description" className="text-slate-700">
              Description <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="category-description"
              rows={3}
              placeholder="A short description of the category."
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? 'category-description-error' : undefined
              }
              disabled={isSubmitting}
              {...register('description')}
            />
            {errors.description?.message && (
              <p
                id="category-description-error"
                className="text-xs text-red-600"
              >
                {errors.description.message}
              </p>
            )}
          </div>

          <DialogFooter className="gap-2 pt-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
              className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="gap-2 bg-blue-600 text-white hover:bg-blue-700"
            >
              {isSubmitting && (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              )}
              <span>
                {isSubmitting
                  ? 'Saving...'
                  : isEditMode
                    ? 'Save Changes'
                    : 'Add Category'}
              </span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}