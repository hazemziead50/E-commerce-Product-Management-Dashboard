// src/features/products/pages/EditProductPage.tsx
import { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Info,
  Loader2,
  PackageX,
  RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProductForm } from '../components/ProductForm';
import {
  mapFormValuesToProductVariants,
  mapFormValuesToUpdatePayload,
  mapProductToFormValues,
} from '../forms/product.form.mappers';
import type { ProductFormValues } from '../forms/product.form.types';
import { useProductCategoriesQuery } from '../hooks/useProductCategoriesQuery';
import { isValidProductId, useProductQuery } from '../hooks/useProductQuery';
import { useUpdateProductMutation } from '../hooks/useUpdateProductMutation';
import {
  getStoredProductVariants,
  saveStoredProductVariants,
} from '../utils/productVariants.storage';

function parseRouteProductId(rawId: string | undefined): number | null {
  if (!rawId || !/^\d+$/.test(rawId)) {
    return null;
  }
  const numericId = Number(rawId);
  return isValidProductId(numericId) ? numericId : null;
}

export function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const productId = parseRouteProductId(id);
  const hasValidId = isValidProductId(productId);

  const {
    data: product,
    isLoading: isLoadingProduct,
    isError: isProductError,
    error: productError,
    refetch: refetchProduct,
  } = useProductQuery(productId);

  const {
    data: categories = [],
    isLoading: isLoadingCategories,
    isError: isCategoriesError,
    refetch: refetchCategories,
  } = useProductCategoriesQuery();
  
  const updateMutation = useUpdateProductMutation();

  const formDefaultValues = useMemo(() => {
    if (!product) return undefined;
    const storedVariants = getStoredProductVariants(product.id);
    return mapProductToFormValues(product, storedVariants);
  }, [product]);

  

  const handleUpdateProduct = async (values: ProductFormValues) => {
    if (!product) return;

    const payload = mapFormValuesToUpdatePayload(values);
    const variants = mapFormValuesToProductVariants(values);

    try {
      await updateMutation.mutateAsync({
        id: product.id,
        payload,
      });

      // Saving variables locally in local storage
      saveStoredProductVariants(product.id, variants);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isNotFoundError =
    productError instanceof Error &&
    productError.message.toLowerCase().includes('not found');

  return (
    <div className="w-full space-y-4">
      {/* Page header and back button*/}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Edit Product
          </h1>
          <p className="text-xs text-slate-500 sm:text-sm">
            {product
              ? `Editing "${product.title}" (ID: #${product.id})`
              : 'Update product details, pricing, stock, and variants.'}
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

      {/*  Invalid ID*/}
      {!hasValidId && (
        <div
          role="alert"
          className="flex flex-col items-center justify-center gap-3 rounded-xl border border-red-200 bg-white px-4 py-14 text-center shadow-2xs"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="max-w-md space-y-1">
            <h2 className="text-base font-semibold text-slate-900">
              Invalid Product ID
            </h2>
            <p className="text-xs text-slate-500">
              The product identifier in the URL (&ldquo;{id ?? ''}&rdquo;) is
              not a valid positive integer.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => navigate('/products')}
            className="mt-1 border-slate-200 text-slate-700"
          >
            Return to Products List
          </Button>
        </div>
      )}

      {/*Loading State */}
      {hasValidId && isLoadingProduct && (
        <div
          role="status"
          className="flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-16 text-center shadow-2xs"
        >
          <Loader2
            className="h-8 w-8 animate-spin text-blue-600"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Loading product details...
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Fetching product #{productId} from the server.
            </p>
          </div>
        </div>
      )}

      {/* Failed / Not Found State */}
      {hasValidId && !isLoadingProduct && isProductError && (
        <div
          role="alert"
          className="flex flex-col items-center justify-center gap-3 rounded-xl border border-red-200 bg-white px-4 py-14 text-center shadow-2xs"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            {isNotFoundError ? (
              <PackageX className="h-6 w-6" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            )}
          </div>
          <div className="max-w-md space-y-1">
            <h2 className="text-base font-semibold text-slate-900">
              {isNotFoundError ? 'Product Not Found' : 'Failed to Load Product'}
            </h2>
            <p className="text-xs text-slate-500">
              {productError instanceof Error
                ? productError.message
                : 'An unexpected error occurred while fetching product details.'}
            </p>
          </div>
          <div className="mt-1 flex items-center gap-2">
            {!isNotFoundError && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void refetchProduct()}
                className="gap-1.5 border-slate-200 text-slate-700"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Retry</span>
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => navigate('/products')}
              className="border-slate-200 text-slate-700"
            >
              Back to Products
            </Button>
          </div>
        </div>
      )}

      {/* Missing Product Guard*/}
      {hasValidId && !isLoadingProduct && !isProductError && !product && (
        <div
          role="alert"
          className="flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-14 text-center shadow-2xs"
        >
          <PackageX className="h-8 w-8 text-slate-400" aria-hidden="true" />
          <p className="text-sm font-semibold text-slate-900">
            Product not found
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => navigate('/products')}
          >
            Back to Products
          </Button>
        </div>
      )}

      {/* Product fetching is complete.*/}
      {hasValidId && !isLoadingProduct && !isProductError && product && (
        <>
          {/*Simulation notice */}
          <div
            role="note"
            className="flex items-center gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-2.5 text-xs text-blue-900"
          >
            <Info
              className="h-4 w-4 shrink-0 text-blue-600"
              aria-hidden="true"
            />
            <p>
              <span className="font-semibold">Simulated API Environment:</span>{' '}
              DummyJSON simulates product updates (PATCH) without persisting
              changes on its server. Product variants are saved locally in your
              browser.
            </p>
          </div>

          {/* Success message after the update */}
          {updateMutation.isSuccess && updateMutation.data && (
            <div
              role="status"
              className="flex flex-col justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-emerald-950 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold">
                    Product &ldquo;{updateMutation.data.title}&rdquo; updated
                    (Simulated)
                  </p>
                  <p className="text-xs text-emerald-800">
                    The PATCH request succeeded and affected caches were
                    invalidated. Product variants have been persisted in
                    localStorage.
                  </p>
                </div>
              </div>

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

          {/* Error message when update fails and preserving user input*/}
          {updateMutation.isError && (
            <div
              role="alert"
              className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-red-900"
            >
              <AlertCircle
                className="h-5 w-5 shrink-0 text-red-600"
                aria-hidden="true"
              />
              <p className="text-xs font-medium text-red-800">
                <span className="font-semibold">Failed to update product: </span>
                {updateMutation.error instanceof Error
                  ? updateMutation.error.message
                  : 'An unexpected error occurred. Your changes have been preserved.'}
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
            defaultValues={formDefaultValues}
            resetKey={product.id}
            onSubmit={handleUpdateProduct}
            onCancel={() => navigate('/products')}
            isSubmitting={updateMutation.isPending}
            submitLabel="Save Changes"
          />
        </>
      )}
    </div>
  );
}