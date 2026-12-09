import { BASE_URL } from "../config.js";
import type { Product } from "../models/product.js";
import { handleApiError } from "../utils/apiErrors.js";
export async function getAllProducts(): Promise<Product[]> {
  const response = await fetch(`${BASE_URL}/products`);

 if (!response.ok) {
  handleApiError(response, "fetch products");
}

  const data = await response.json();

  return data.products;
}
export async function getProductById(id: number): Promise<Product> {
  const response = await fetch(`${BASE_URL}/products/${id}`);

  if (!response.ok) {
  handleApiError(response, "fetch product");
}

  const product = await response.json();

  return product;
}
export async function searchProducts(query: string): Promise<Product[]> {
  const response = await fetch(
    `${BASE_URL}/products/search?q=${encodeURIComponent(query)}`
  );

 if (!response.ok) {
  handleApiError(response, "fetch products");
}

  const data = await response.json();

  return data.products;
}
export async function getProductsWithPagination(
  limit: number,
  skip: number
): Promise<Product[]> {
  const response = await fetch(
    `${BASE_URL}/products?limit=${limit}&skip=${skip}`
  );

  if (!response.ok) {
  handleApiError(response, "fetch products");
}

  const data = await response.json();

  return data.products;
}