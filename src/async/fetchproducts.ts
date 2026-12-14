import { getProductById } from "../api/productClient.js";
import type { Product } from "../models/product.js";

export async function fetchThreeSequential(
  ids: number[]
): Promise<Product[]> {
  const products: Product[] = [];

  for (const id of ids) {
    const product = await getProductById(id);
    products.push(product);
  }

  return products;
}
export async function fetchThreeParallel(
  ids: number[]
): Promise<Product[]> {
  const products = await Promise.all(
    ids.map((id) => getProductById(id))
  );

  return products;
}