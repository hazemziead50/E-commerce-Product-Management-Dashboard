// src/features/products/components/DeleteProductDialog.tsx
import { AlertCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { Product } from '../api/products.api.types';

interface DeleteProductDialogProps {
  product: Product | null;
  isDeleting: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onConfirm: (productId: number) => void;
}

export function DeleteProductDialog({
  product,
  isDeleting,
  errorMessage,
  onClose,
  onConfirm,
}: DeleteProductDialogProps) {
  const isOpen = product !== null;

  const handleOpenChange = (open: boolean) => {
    // Prevent the window from closing while the delete request is being executed
    if (!open && !isDeleting) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <DialogTitle className="text-slate-900">
                Delete Product
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500">
                This action cannot be undone.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {product && (
          <div className="space-y-3 py-2 text-sm text-slate-600">
            <p>
              Are you sure you want to delete{' '}
              <span className="font-semibold text-slate-900">
                &ldquo;{product.title}&rdquo;
              </span>
              ?
            </p>

            <p className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
              <strong>Simulation Notice:</strong> DummyJSON simulates deletion
              and returns a mock confirmation without permanently removing the
              item from its server database.
            </p>

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-600"
                  aria-hidden="true"
                />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>
        )}

        <DialogFooter className="gap-2 sm:gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isDeleting}
            className="border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </Button>

          <Button
            type="button"
            variant="destructive"
            disabled={isDeleting || !product}
            onClick={() => {
              if (product) {
                onConfirm(product.id);
              }
            }}
            className="gap-1.5 bg-red-600 text-white hover:bg-red-700"
          >
            {isDeleting && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            <span>{isDeleting ? 'Deleting...' : 'Delete Product'}</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}