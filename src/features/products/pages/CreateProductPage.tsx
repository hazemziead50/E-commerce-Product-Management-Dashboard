// src/features/products/pages/CreateProductPage.tsx

import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Info,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

import { ProductForm } from '../components/ProductForm';
import {type ProductFormValues,} from '../forms/product.form.types';
import {mapFormValuesToCreatePayload} from '@/features/products/forms/product.form.mappers'
import { useCreateProductMutation } from '../hooks/useCreateProductMutation';
import { useProductCategoriesQuery } from '../hooks/useProductCategoriesQuery';

export function CreateProductPage() {
  const navigate = useNavigate();

  const {
    data: categories = [],
    isLoading: isLoadingCategories,
    isError: isCategoriesError,
    refetch: refetchCategories,
  } = useProductCategoriesQuery();

  const createMutation = useCreateProductMutation();

  const handleCreateProduct = async (values: ProductFormValues) => {
   
    const payload = mapFormValuesToCreatePayload(values);

    try {
      await createMutation.mutateAsync(payload);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full space-y-4">
     
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Create Product
          </h1>
          <p className="text-xs text-slate-500 sm:text-sm">
            Add a new product to your catalog with pricing, stock, and gallery images.
          </p>
        </div>

        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-2xs transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 sm:self-auto"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Products</span>
        </Link>
      </div>

      
      <div
        role="note"
        className="flex items-center gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2.5 text-xs text-blue-900"
      >
        <Info className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
        <p>
          <span className="font-semibold">Simulated API Environment:</span> DummyJSON
          simulates product creation and returns a mock response without persisting
          changes to its database.
        </p>
      </div>

      {/* sucscess message*/}
      { createMutation.isSuccess && createMutation.data && (
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <p className="font-semibold">
            Product &ldquo;{createMutation.data.title}&rdquo; created (ID:{' '}
            {createMutation.data.id})
          </p>
          <p className="mt-1 text-xs text-emerald-700">
            Note: DummyJSON simulates creation and does not persist new products on
            refetch.
          </p>
  

          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => navigate('/products')}
            className="shrink-0 border-emerald-300 bg-white text-emerald-900 hover:bg-emerald-100"
          >
            Return to Products List
          </Button>
        </div>
      )}

      {/*error message */}
      {createMutation.isError && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-red-900"
        >
          <AlertCircle
            className="h-5 w-5 shrink-0 text-red-600"
            aria-hidden="true"
          />
          <p className="text-xs font-medium text-red-800">
            <span className="font-semibold">Failed to create product: </span>
            {createMutation.error instanceof Error
              ? createMutation.error.message
              : 'An unexpected error occurred. Your form inputs have been preserved.'}
          </p>
        </div>
      )}

     
      <ProductForm
        categories={categories}
        isLoadingCategories={isLoadingCategories}
        isCategoriesError={isCategoriesError}
        onRetryCategories={() => {
          void refetchCategories();
        }}
        onSubmit={handleCreateProduct}
        onCancel={() => navigate('/products')}
        isSubmitting={createMutation.isPending}
        submitLabel="Create Product"
      />
    </div>
  );
}