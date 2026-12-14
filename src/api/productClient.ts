
import { BASE_URL } from "../config.js";
import type { Product, ProductsResponse } from "../models/product.js";
import { handleApiError } from "../utils/apiErrors.js";

async function fetchWithErrorHandling(url: string): Promise<Response> {
  try {
    return await fetch(url);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : String(error);

    throw new Error(
      `Network error while requesting ${url}: ${message}`,
      { cause: error }
    );
  }
}
export async function getAllProducts(): Promise<ProductsResponse> {
  const response = await fetchWithErrorHandling(`${BASE_URL}/products`);

  if (!response.ok) {
    handleApiError(response, "fetch products");
  }

  const data: ProductsResponse = await response.json();

  return data;
}

export async function getProductById(id: number): Promise<Product> {
  const response = await fetchWithErrorHandling(`${BASE_URL}/products/${id}`);

  if (!response.ok) {
    handleApiError(response, "fetch product");
  }

  const product: Product = await response.json();

  return product;
}

export async function searchProducts(
  query: string
): Promise<ProductsResponse> {
  const response = await fetchWithErrorHandling(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    handleApiError(response, "fetch products");
  }

  const data: ProductsResponse = await response.json();

  return data;
}

export async function getProductsWithPagination(
  limit: number,
  skip: number
): Promise<ProductsResponse> {
  const response = await fetchWithErrorHandling(`${BASE_URL}/products?limit=${limit}&skip=${skip}`
  );

  if (!response.ok) {
    handleApiError(response, "fetch products");
  }

  const data: ProductsResponse = await response.json();

  return data;
}
