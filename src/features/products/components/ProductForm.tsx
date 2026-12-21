
import { useEffect, useRef } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle,Layers, ImagePlus, Loader2, RotateCw, Trash2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type { ProductCategoryOption } from '../api/products.api.types'
import {DEFAULT_PRODUCT_FORM_VALUES} from '@/features/products/forms/product.form.defaults'
import {
  type ProductFormInput,
  type ProductFormValues,
} from '../forms/product.form.types';
import { productSchema } from '../schemas/product.schema';

interface ProductFormProps {
  defaultValues?: ProductFormInput;
  resetKey?: string | number;
  categories: readonly ProductCategoryOption[];
  isLoadingCategories?: boolean;
 isCategoriesError: boolean;
  onRetryCategories: () => void;
  onSubmit: (values: ProductFormValues) => void | Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
  submitLabel?: string;
}

export function ProductForm({
  defaultValues = DEFAULT_PRODUCT_FORM_VALUES,
  resetKey = 'create',
  categories,
  isLoadingCategories = false,
  isCategoriesError,
  onRetryCategories,
  onSubmit,
  onCancel,
  isSubmitting,
  submitLabel = 'Create Product',
}: ProductFormProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormInput, unknown, ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues,
  });

  // 1. Additional image link array
  const {
    fields: imageFields,
    append: appendImage,
    remove: removeImage,
  } = useFieldArray({
    control,
    name: 'additionalImages',
  });

  // 2. Product Variables Matrix 
 const {
    fields: variantFields,
    append: appendVariant,
    remove: removeVariant,
  } = useFieldArray({
    control,
    name: 'variants',
  });

  const previousResetKeyRef = useRef<string | number>(resetKey);
  useEffect(() => {
    if (previousResetKeyRef.current !== resetKey) {
      reset(defaultValues);
      previousResetKeyRef.current = resetKey;
    }
  }, [resetKey, defaultValues, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full"
    >
      
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
     
        <div className="space-y-4 lg:col-span-7">
          {/* 1.(Basic Information) */}
          <section
            aria-labelledby="section-basic-info"
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
          >
            <div className="mb-3 border-b border-slate-100 pb-2.5">
              <h2
                id="section-basic-info"
                className="text-base font-semibold text-slate-900"
              >
                Basic Information
              </h2>
              <p className="text-xs text-slate-500">
                Enter the core product details displayed to customers.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {/*  Title */}
              <div className="sm:col-span-2 space-y-1">
                <Label htmlFor="product-title" className="text-slate-700">
                  Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="product-title"
                  placeholder="e.g., Wireless Noise-Cancelling Headphones"
                  aria-invalid={Boolean(errors.title)}
                  aria-describedby={errors.title ? 'product-title-error' : undefined}
                  disabled={isSubmitting}
                  {...register('title')}
                />
                {errors.title && (
                  <p id="product-title-error" className="text-xs font-medium text-red-600">
                    {errors.title.message}
                  </p>
                )}
              </div>

              {/*  Description */}
              <div className="sm:col-span-2 space-y-1">
                <Label htmlFor="product-description" className="text-slate-700">
                  Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="product-description"
                  rows={2}
                  placeholder="Describe the key features, specifications, and materials..."
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={
                    errors.description ? 'product-description-error' : undefined
                  }
                  disabled={isSubmitting}
                  {...register('description')}
                />
                {errors.description && (
                  <p
                    id="product-description-error"
                    className="text-xs font-medium text-red-600"
                  >
                    {errors.description.message}
                  </p>
                )}
              </div>

              {/*  Category */}
              <div className="space-y-1.5">
                <label
                  htmlFor="product-category"
                  className="text-sm font-medium text-slate-700"
                >
                  Category <span className="text-red-500">*</span>
                </label>

                {isCategoriesError ? (
                  <div
                    role="alert"
                    className="flex h-9 items-center justify-between gap-2 rounded-md border border-red-200 bg-red-50 px-3 text-xs text-red-700"
                  >
                    <span className="flex items-center gap-1.5">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Failed to load categories</span>
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={onRetryCategories}
                      disabled={isSubmitting}
                      className="h-7 gap-1 px-2 text-xs font-medium text-red-700 hover:bg-red-100 hover:text-red-800"
                    >
                      <RotateCw className="h-3 w-3" aria-hidden="true" />
                      <span>Retry</span>
                    </Button>
                  </div>
                ) : (
                  <select
                    id="product-category"
                    disabled={isLoadingCategories || isSubmitting}
                    aria-invalid={Boolean(errors.category)}
                    aria-describedby={errors.category ? 'product-category-error' : undefined}
                    className={cn(
                      'flex h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700 shadow-2xs transition-colors',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:border-blue-600',
                      'disabled:cursor-not-allowed disabled:opacity-50'
                    )}
                    {...register('category')}
                  >
                    <option value="">
                      {isLoadingCategories ? 'Loading categories...' : 'Select a category'}
                    </option>
                    {categories.map((category) => (
                      <option key={category.slug} value={category.slug}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                )}

                {errors.category && (
                  <p id="product-category-error" className="text-xs text-red-600">
                    {errors.category.message}
                  </p>
                )}
              </div>
              {/*   Brand */}
              <div className="space-y-1">
                <Label htmlFor="product-brand" className="text-slate-700">
                  Brand <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="product-brand"
                  placeholder="e.g., Sony, Apple, Logitech"
                  aria-invalid={Boolean(errors.brand)}
                  aria-describedby={errors.brand ? 'product-brand-error' : undefined}
                  disabled={isSubmitting}
                  {...register('brand')}
                />
                {errors.brand && (
                  <p id="product-brand-error" className="text-xs font-medium text-red-600">
                    {errors.brand.message}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* 4.(Images & Repeatable URLs) */}
          <section
            aria-labelledby="section-images"
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
          >
            <div className="mb-3 border-b border-slate-100 pb-2.5">
              <h2
                id="section-images"
                className="text-base font-semibold text-slate-900"
              >
                Images
              </h2>
              <p className="text-xs text-slate-500">
                Provide valid HTTP or HTTPS URLs for the thumbnail and gallery images.
              </p>
            </div>

            <div className="space-y-3.5">
              {/* Thumbnail URL */}
              <div className="space-y-1">
                <Label htmlFor="product-thumbnail" className="text-slate-700">
                  Thumbnail URL <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="product-thumbnail"
                  type="url"
                  placeholder="https://example.com/images/product-thumb.jpg"
                  aria-invalid={Boolean(errors.thumbnail)}
                  aria-describedby={
                    errors.thumbnail ? 'product-thumbnail-error' : undefined
                  }
                  disabled={isSubmitting}
                  {...register('thumbnail')}
                />
                {errors.thumbnail && (
                  <p
                    id="product-thumbnail-error"
                    className="text-xs font-medium text-red-600"
                  >
                    {errors.thumbnail.message}
                  </p>
                )}
              </div>

                {/* Additional Images*/}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-slate-700">Additional Image URLs</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => appendImage({ url: '' })}
                    disabled={isSubmitting}
                    className="h-8 gap-1.5 border-slate-200 text-xs text-slate-700 hover:bg-slate-50"
                  >
                    <ImagePlus className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                    <span>Add Image URL</span>
                  </Button>
                </div>

                {imageFields.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50/70 px-3 py-2 text-center text-xs text-slate-500">
                    No additional images added. Click &ldquo;Add Image URL&rdquo; to attach
                    gallery images.
                  </p>
                ) : (
                  <div className="max-h-36 space-y-2 overflow-y-auto pr-1">
                    {imageFields.map((field, index) => {
                      const rowError = errors.additionalImages?.[index]?.url;

                      return (
                        <div key={field.id} className="space-y-1">
                          <div className="flex items-center gap-2">
                            <div className="flex-1">
                              <Label
                                htmlFor={`additional-image-${field.id}`}
                                className="sr-only"
                              >
                                Additional Image URL {index + 1}
                              </Label>
                              <Input
                                id={`additional-image-${field.id}`}
                                type="url"
                                placeholder={`https://example.com/images/gallery-${index + 1}.jpg`}
                                aria-invalid={Boolean(rowError)}
                                aria-describedby={
                                  rowError
                                    ? `additional-image-error-${field.id}`
                                    : undefined
                                }
                                disabled={isSubmitting}
                                {...register(`additionalImages.${index}.url`)}
                              />
                            </div>

                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => removeImage(index)}
                              disabled={isSubmitting}
                              aria-label={`Remove additional image ${index + 1}`}
                              className="h-9 w-9 shrink-0 text-slate-500 hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </Button>
                          </div>

                          {rowError && (
                            <p
                              id={`additional-image-error-${field.id}`}
                              className="text-xs font-medium text-red-600"
                            >
                              {rowError.message}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* right colomn */}
        <div className="space-y-4 lg:col-span-5">
         
          <section
            aria-labelledby="section-pricing"
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
          >
            <div className="mb-3 border-b border-slate-100 pb-2.5">
              <h2
                id="section-pricing"
                className="text-base font-semibold text-slate-900"
              >
                Pricing
              </h2>
              <p className="text-xs text-slate-500">
                Set the base price in USD and discount percentage.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {/*  Price */}
              <div className="space-y-1">
                <Label htmlFor="product-price" className="text-slate-700">
                  Price ($) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="product-price"
                  type="text"
                  placeholder="0.00"
                  aria-invalid={Boolean(errors.price)}
                  aria-describedby={errors.price ? 'product-price-error' : undefined}
                  disabled={isSubmitting}
                  {...register('price')}
                />
                {errors.price && (
                  <p id="product-price-error" className="text-xs font-medium text-red-600">
                    {errors.price.message}
                  </p>
                )}
              </div>

              {/* Discount Percentage */}
              <div className="space-y-1">
                <Label htmlFor="product-discount" className="text-slate-700">
                  Discount (%) <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="product-discount"
                  type="text"
                  min="0"
                  max="100"
                  placeholder="0"
                  aria-invalid={Boolean(errors.discountPercentage)}
                  aria-describedby={
                    errors.discountPercentage ? 'product-discount-error' : undefined
                  }
                  disabled={isSubmitting}
                  {...register('discountPercentage')}
                />
                {errors.discountPercentage && (
                  <p
                    id="product-discount-error"
                    className="text-xs font-medium text-red-600"
                  >
                    {errors.discountPercentage.message}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* 3. (Inventory) */}
          <section
            aria-labelledby="section-inventory"
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
          >
            <div className="mb-3 border-b border-slate-100 pb-2.5">
              <h2
                id="section-inventory"
                className="text-base font-semibold text-slate-900"
              >
                Inventory
              </h2>
              <p className="text-xs text-slate-500">
                Manage available stock quantity and unique SKU identifier.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {/*  Stock Quantity */}
              <div className="space-y-1">
                <Label htmlFor="product-stock" className="text-slate-700">
                  Stock Quantity <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="product-stock"
                  type="text"
                  step="1"
                  placeholder="0"
                  aria-invalid={Boolean(errors.stock)}
                  aria-describedby={errors.stock ? 'product-stock-error' : undefined}
                  disabled={isSubmitting}
                  {...register('stock')}
                />
                {errors.stock && (
                  <p id="product-stock-error" className="text-xs font-medium text-red-600">
                    {errors.stock.message}
                  </p>
                )}
              </div>

              {/*   SKU */}
              <div className="space-y-1">
                <Label htmlFor="product-sku" className="text-slate-700">
                  SKU <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="product-sku"
                  placeholder="e.g., AUD-WH-001"
                  aria-invalid={Boolean(errors.sku)}
                  aria-describedby={errors.sku ? 'product-sku-error' : undefined}
                  disabled={isSubmitting}
                  {...register('sku')}
                />
                {errors.sku && (
                  <p id="product-sku-error" className="text-xs font-medium text-red-600">
                    {errors.sku.message}
                  </p>
                )}
              </div>
            </div>
          </section>


          {/*  Product Variants */}
          <section className="lg:grid-cols-12 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6 space-y-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  <h2 className="text-base font-semibold text-slate-900">
                    Product Variants
                  </h2>
                </div>
                <p className="mt-0.5 text-xs text-slate-500">
                  Define size, color, or configuration options with unique SKUs.
                  Saved locally in your browser separately from DummyJSON.
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isSubmitting}
                onClick={() =>
                  appendVariant({
                    variantId: '',
                    name: '',
                    sku: '',
                    price: '',
                    stock: '',
                  })
                }
                className="h-8 gap-1.5 self-start border-slate-200 text-xs text-slate-700 sm:self-auto"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add Variant</span>
              </Button>
            </div>

            {variantFields.length === 0 ? (
              <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50/60 px-4 py-4 text-center text-xs text-slate-500">
                No variants configured for this product. Click &ldquo;Add
                Variant&rdquo; to create options with distinct SKUs and pricing.
              </p>
            ) : (
              <div className="space-y-3">
                {variantFields.map((field, index) => {
                  const variantErrors = errors.variants?.[index];

                  return (
                    <div
                      key={field.id}
                      className="rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Variant #{index + 1}
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          disabled={isSubmitting}
                          onClick={() => removeVariant(index)}
                          aria-label={`Remove variant ${index + 1}`}
                          className="h-7 gap-1 px-2 text-xs text-slate-500 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {/* Variant Name */}
                        <div className="space-y-1">
                          <Label htmlFor={`variant-name-${field.id}`} className="text-xs">
                            Name <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id={`variant-name-${field.id}`}
                            type="text"
                            placeholder="e.g., Midnight Black / 128GB"
                            aria-invalid={Boolean(variantErrors?.name)}
                            disabled={isSubmitting}
                            className="bg-white"
                            {...register(`variants.${index}.name`)}
                          />
                          {variantErrors?.name && (
                            <p className="text-xs text-red-600">
                              {variantErrors.name.message}
                            </p>
                          )}
                        </div>

                        {/* Variant SKU */}
                        <div className="space-y-1">
                          <Label htmlFor={`variant-sku-${field.id}`} className="text-xs">
                            SKU <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id={`variant-sku-${field.id}`}
                            type="text"
                            placeholder="e.g., SKU-BLK-128"
                            aria-invalid={Boolean(variantErrors?.sku)}
                            disabled={isSubmitting}
                            className="bg-white"
                            {...register(`variants.${index}.sku`)}
                          />
                          {variantErrors?.sku && (
                            <p className="text-xs text-red-600">
                              {variantErrors.sku.message}
                            </p>
                          )}
                        </div>

                        {/* Variant Price */}
                        <div className="space-y-1">
                          <Label htmlFor={`variant-price-${field.id}`} className="text-xs">
                            Price (USD) <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id={`variant-price-${field.id}`}
                            type="text"
                            inputMode="decimal"
                            placeholder="0.00"
                            aria-invalid={Boolean(variantErrors?.price)}
                            disabled={isSubmitting}
                            className="bg-white"
                            {...register(`variants.${index}.price`)}
                          />
                          {variantErrors?.price && (
                            <p className="text-xs text-red-600">
                              {variantErrors.price.message}
                            </p>
                          )}
                        </div>

                        {/* Variant Stock */}
                        <div className="space-y-1">
                          <Label htmlFor={`variant-stock-${field.id}`} className="text-xs">
                            Stock <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id={`variant-stock-${field.id}`}
                            type="text"
                            inputMode="numeric"
                            placeholder="0"
                            aria-invalid={Boolean(variantErrors?.stock)}
                            disabled={isSubmitting}
                            className="bg-white"
                            {...register(`variants.${index}.stock`)}
                          />
                          {variantErrors?.stock && (
                            <p className="text-xs text-red-600">
                              {variantErrors.stock.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/*    Actions */}
          <div className="flex flex-col-reverse gap-2.5 rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isSubmitting}
              className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="gap-2 bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-600"
            >
              {isSubmitting && (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              )}
              <span>{isSubmitting ? 'Saving...' : submitLabel}</span>
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}