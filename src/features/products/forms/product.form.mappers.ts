import type { CreateProductPayload, Product, ProductVariant, UpdateProductPayload } from "../api/products.api.types";
import type { ProductFormInput, ProductFormValues } from "./product.form.types";

// Form for creat a new product
export function mapFormValuesToCreatePayload(
    value:ProductFormValues):CreateProductPayload {
        return {
            title: value.title,
            description: value.description,
            category: value.category,
            brand: value.brand,
            price: value.price,
            discountPercentage: value.discountPercentage,
            stock: value.stock,
            sku: value.sku,
            thumbnail: value.thumbnail,
            images:value.additionalImages.map((img)=>img.url)
        }
    }

// Form when we need edite a product
export function mapProductToFormValues(product: Product,
  variants: readonly ProductVariant[] = []
): ProductFormInput {
  return {
    title: product.title,
    description: product.description,
    category: product.category,
    brand: product.brand ?? '',
    price: String(product.price),
    discountPercentage: String(product.discountPercentage),
    stock: String(product.stock),
    sku: product.sku ?? '',
    thumbnail: product.thumbnail,
    additionalImages: product.images.map((url) => ({ url })),
    variants: variants.map((variant) => ({
      variantId: variant.id,
      name: variant.name,
      sku: variant.sku,
      price: String(variant.price),
      stock: String(variant.stock),
    })),
  };
}

export function mapFormValuesToUpdatePayload(
  values: ProductFormValues
): UpdateProductPayload {
  return mapFormValuesToCreatePayload(values);
}


export function mapFormValuesToProductVariants(
  values: ProductFormValues
): ProductVariant[] {
  return values.variants.map((variant) => ({
    id: variant.variantId || crypto.randomUUID(),
    name: variant.name,
    sku: variant.sku,
    price: variant.price,
    stock: variant.stock,
  }));
}
