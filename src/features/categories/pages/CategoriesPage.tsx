
import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FolderPlus,
  Loader2,
  Plus,
  RotateCw,
  Tags,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { LocalCategory } from '../api/category.api.types';
import { CategoriesTable } from '../components/CategoriesTable';
import { CategoryFormDialog } from '../components/CategoryFormDialog';
import { DeleteCategoryDialog } from '../components/DeleteCategoryDialog';
import {
  mapFormValuesToCategoryPayload,
  type CategoryFormOutput,
} from '../forms/category.form.types';
import {
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
  useUpdateCategoryMutation,
} from '../hooks/useCategoryMutations';
import { useLocalCategoriesQuery } from '../hooks/useLocalCategoriesQuery';

export function CategoriesPage() {
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<LocalCategory | null>(null);
  const [deletingCategory, setDeletingCategory] =
    useState<LocalCategory | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const {
    data: categories = [],
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  } = useLocalCategoriesQuery();

  const createMutation = useCreateCategoryMutation();
  const updateMutation = useUpdateCategoryMutation();
  const deleteMutation = useDeleteCategoryMutation();

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const activeMutationError =
    createMutation.error instanceof Error
      ? createMutation.error.message
      : updateMutation.error instanceof Error
        ? updateMutation.error.message
        : null;

  const handleOpenCreate = () => {
    createMutation.reset();
    updateMutation.reset();
    setEditingCategory(null);
    setIsFormDialogOpen(true);
  };

  const handleOpenEdit = (category: LocalCategory) => {
    createMutation.reset();
    updateMutation.reset();
    setEditingCategory(category);
    setIsFormDialogOpen(true);
  };

  const handleFormSubmit = async (values: CategoryFormOutput) => {
    const payload = mapFormValuesToCategoryPayload(values);
    try {
      if (editingCategory) {
        await updateMutation.mutateAsync({
          id: editingCategory.id,
          payload,
        });
        setFeedbackMessage({
          type: 'success',
          text: `Category "${payload.name}" was updated and saved locally.`,
        });
      } else {
        await createMutation.mutateAsync(payload);
        setFeedbackMessage({
          type: 'success',
          text: `Category "${payload.name}" was created and saved locally.`,
        });
      }
      setIsFormDialogOpen(false);
      setEditingCategory(null);
    } catch {
      return;
    }
  };

  const handleConfirmDelete = async (category: LocalCategory) => {
    try {
      await deleteMutation.mutateAsync(category.id);
      setFeedbackMessage({
        type: 'success',
        text: `Category "${category.name}" was deleted from local storage.`,
      });
      setDeletingCategory(null);
    } catch (err) {
      setFeedbackMessage({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Failed to delete the selected category.',
      });
      setDeletingCategory(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page header*/}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Category Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create, edit, and manage product categories for your local store.
          </p>
        </div>

        <Button
          type="button"
          onClick={handleOpenCreate}
          className="gap-2 self-start bg-blue-600 text-white hover:bg-blue-700 sm:self-auto"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Category</span>
        </Button>
      </div>

       {/* Status message */}
      {feedbackMessage && (
        <div
          role={feedbackMessage.type === 'error' ? 'alert' : 'status'}
          className={
            feedbackMessage.type === 'success'
              ? 'flex items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800'
              : 'flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800'
          }
        >
          <div className="flex items-center gap-2.5">
            {feedbackMessage.type === 'success' ? (
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                className="h-4 w-4 shrink-0 text-red-600"
                aria-hidden="true"
              />
            )}
            <span>{feedbackMessage.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedbackMessage(null)}
            className="text-xs font-medium underline hover:opacity-80"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Card content*/}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
        {isLoading ? (
          <div
            role="status"
            className="flex flex-col items-center justify-center gap-3 px-4 py-16 text-center"
          >
            <Loader2
              className="h-7 w-7 animate-spin text-blue-600"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-slate-600">
              Loading categories...
            </p>
          </div>
        ) : isError ? (
          <div
            role="alert"
            className="flex flex-col items-center justify-center gap-3 px-4 py-16 text-center"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
              <AlertCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-slate-900">
                Unable to load categories
              </h2>
              <p className="text-xs text-slate-500">
                {error instanceof Error
                  ? error.message
                  : 'Something went wrong while reading local categories.'}
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                void refetch();
              }}
              className="mt-1 gap-1.5 border-slate-200"
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry</span>
            </Button>
          </div>
        ) : categories.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 px-4 py-16 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <Tags className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-slate-900">
                No categories yet
              </h2>
              <p className="text-xs text-slate-500">
                Get started by creating your first product category.
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              onClick={handleOpenCreate}
              className="mt-1 gap-1.5 bg-blue-600 text-white hover:bg-blue-700"
            >
              <FolderPlus className="h-4 w-4" aria-hidden="true" />
              <span>Add Category</span>
            </Button>
          </div>
        ) : (
          <CategoriesTable
            categories={categories}
            isFetching={isFetching}
            onEdit={handleOpenEdit}
            onDelete={setDeletingCategory}
          />
        )}
      </div>

     {/*Common dialog for adding and editing */}
      <CategoryFormDialog
        open={isFormDialogOpen}
        onOpenChange={(open) => {
          setIsFormDialogOpen(open);
          if (!open) {
            setEditingCategory(null);
            createMutation.reset();
            updateMutation.reset();
          }
        }}
        editingCategory={editingCategory}
        existingCategories={categories}
        onSubmit={handleFormSubmit}
        isSubmitting={isSubmitting}
        submitError={activeMutationError}
      />

      {/* Delete confirmation dialog */}
      <DeleteCategoryDialog
        category={deletingCategory}
        onClose={() => setDeletingCategory(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={deleteMutation.isPending}
      />
    </div>
  );
}