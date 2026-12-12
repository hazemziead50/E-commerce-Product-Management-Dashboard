import type { ProductVariant  } from '@/features/products/api/products.api.types';

const VARIANTS_STORAGE_PREFIX = 'ecommerce_admin_product_variants_';

export function getStoredProductVariants(productId: number): ProductVariant[] {
    try {
        const raw = window.localStorage.getItem(`${VARIANTS_STORAGE_PREFIX}${productId}`);
        if(!raw) return[];
        const parsed:unknown=JSON.parse(raw);
        return Array.isArray(parsed) ? (parsed as ProductVariant[]) : []
    } catch {
        return []
    }   

}

export function saveStoredProductVariants(
    productId:number,
    variants: readonly ProductVariant[]
): void {

    try {
        window.localStorage.setItem(
            `${VARIANTS_STORAGE_PREFIX}${productId}`,
            JSON.stringify(variants) 
        )
    } catch {
        return
    }
}
export function removeStoredProductVariants(productId:number):void {
    try {
        window.localStorage.removeItem(`${VARIANTS_STORAGE_PREFIX}${productId}`)
    } catch {
        return
    }
}