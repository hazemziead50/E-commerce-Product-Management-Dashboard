
import { AlertTriangle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { LocalCategory } from '@/features/categories/api/category.api.types';

interface DeleteCategoryDialogProps {
  category: LocalCategory | null;
  onClose: () => void;
  onConfirm: (category: LocalCategory) => Promise<void> | void;
  isDeleting?: boolean;
}

export function DeleteCategoryDialog({
  category,
  onClose,
  onConfirm,
  isDeleting = false,
}: DeleteCategoryDialogProps) {
  return (
    <Dialog
      open={category !== null}
      onOpenChange={(open) => {
        if (!open && !isDeleting) {
          onClose();
        }
      }}
    >
      <DialogContent className="sm:max-w-md bg-white">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <DialogTitle className="text-base font-semibold text-slate-900">
                Delete Category
              </DialogTitle>
              <DialogDescription className="mt-1 text-xs text-slate-500">
                This action will remove the category from your local store
                configuration.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {category && (
          <p className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700">
            Are you sure you want to delete{' '}
            <span className="font-semibold text-slate-900">
              {category.name}
            </span>{' '}
            (<span className="font-mono text-xs">{category.slug}</span>)?
          </p>
        )}

        <DialogFooter className="gap-2 pt-2 sm:gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isDeleting}
            className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </Button>

          <Button
            type="button"
            variant="destructive"
            disabled={isDeleting || !category}
            onClick={() => {
              if (category) {
                void onConfirm(category);
              }
            }}
            className="gap-2 bg-red-600 text-white hover:bg-red-700"
          >
            {isDeleting && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            <span>{isDeleting ? 'Deleting...' : 'Delete Category'}</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}