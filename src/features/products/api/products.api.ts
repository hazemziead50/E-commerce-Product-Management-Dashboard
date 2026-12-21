
import { API_CONFIG } from '@/config/constants';
import type {
  CreateProductPayload,
  GetProductsParams,
  Product,
  ProductCategoryOption,
  ProductsListResponse,
  DeleteProductResponse,
  UpdateProductPayload,
} from './products.api.types';

async function handleApiResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const fallbackMessage =
      response.status === 404
        ? 'Product not found'
        : `Request failed with status ${response.status}`;

    let errorMessage = fallbackMessage;

    try {
      const errorData: unknown = await response.json();
      if (
        typeof errorData === 'object' &&
        errorData !== null &&
        'message' in errorData &&
        typeof errorData.message === 'string'
      ) {
        errorMessage = errorData.message;
      }
    } catch {
      errorMessage = fallbackMessage;
    }

    throw new Error(errorMessage);
  }

  return (await response.json()) as T;
}

function buildProductsEndpointPath(params: GetProductsParams): string {
 
  switch (params.mode) {
    case 'search': {
      return '/products/search'
    }
    case 'category': {
     
      return '/products/category'   
    }
    case 'all':
    default: {
      return '/products'
    }
  }
}

function buildProductsEndpoint(params: GetProductsParams): string {
  const path = buildProductsEndpointPath(params);
  const skip = (params.page -1)* params.pageSize

  const searchParams = new URLSearchParams({
    limit: String(params.pageSize),
    skip: String(skip),
  })

  if (params.mode === 'search') {
    searchParams.set('q', params.searchQuery.trim());
  }
     return`${API_CONFIG.BASE_URL}${path}?${searchParams.toString()}`
}

export async function getProducts(
  params: GetProductsParams
): Promise<ProductsListResponse> {
  const endpoint = buildProductsEndpoint(params);
  const response = await fetch(endpoint);
  return handleApiResponse<ProductsListResponse>(response);
}

export async function getProductCategories(): Promise<
  readonly ProductCategoryOption[]
> {
  const response = await fetch(`${API_CONFIG.BASE_URL}/products/categories`);
  return handleApiResponse<readonly ProductCategoryOption[]>(response);
}

export async function createProduct(
  payload: CreateProductPayload
): Promise<Product> {
  const response = await fetch(`${API_CONFIG.BASE_URL}/products/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  return handleApiResponse<Product>(response);
}

export async function getProductById(id: number): Promise<Product>{
  const response = await fetch(`${API_CONFIG.BASE_URL}/products/${id}`);
  return handleApiResponse<Product>(response);

}

export async function updateProduct(
  id :number,
  payload : UpdateProductPayload
): Promise <Product> {
  const response = await fetch(`${API_CONFIG.BASE_URL}/products/${id}`,{
    method: 'PATCH',
    headers:{
      'Content-Type': 'application/json',
    },
    body:JSON.stringify(payload),
  });
  return handleApiResponse<Product>(response);
}

export async function deleteProduct(id :number): Promise<DeleteProductResponse>{
  const response = await fetch(`${API_CONFIG.BASE_URL}/products/${id}`,{
    method:'DELETE',
  });
  return handleApiResponse<DeleteProductResponse>(response);
}