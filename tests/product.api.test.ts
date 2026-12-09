
import { describe, it, expect } from "vitest";
import {
  getAllProducts,
  getProductById,
  searchProducts,
  getProductsWithPagination,
} from "../src/api/productClient.js";

describe("Products API", () => {
  // API-001: Get all products
  it("API-001: should retrieve all products", async () => {
    const products = await getAllProducts();

    expect(products.length).toBeGreaterThan(0);
  });

  // API-002: Get an existing product
  it("API-002: should retrieve an existing product by ID", async () => {
    const product = await getProductById(1);

    expect(product.id).toBe(1);
    expect(product.title).toBeTruthy();
  });

  // API-003: Get a non-existing product
  it("API-003: should return an error for a non-existing product", async () => {
    await expect(getProductById(999999)).rejects.toThrow(
      "Failed to fetch product"
    );
  });

  // API-004: Search using an existing keyword
  it("API-004: should find products using an existing keyword", async () => {
    const products = await searchProducts("phone");

    expect(products.length).toBeGreaterThan(0);
  });

  // API-005: Search using an unlikely keyword
  it("API-005: should return an empty array for an unlikely keyword", async () => {
    const products = await searchProducts("xyznonexistent123");

    expect(products).toHaveLength(0);
  });

  // API-006: Limit the number of products
  it("API-006: should return the requested number of products", async () => {
    const products = await getProductsWithPagination(10, 0);

    expect(products).toHaveLength(10);
  });

  // API-007: Skip products using pagination
  it("API-007: should return the next group of products", async () => {
    const firstPage = await getProductsWithPagination(10, 0);
    const secondPage = await getProductsWithPagination(10, 10);

    expect(secondPage).toHaveLength(10);
    expect(secondPage[0]?.id).not.toBe(firstPage[0]?.id);
  });

  // API-008: Validate product data
  it("API-008: should return products with valid data", async () => {
    const products = await getAllProducts();

    for (const product of products) {
      expect(product.id).toBeGreaterThan(0);
      expect(product.title).toBeTruthy();
      expect(product.price).toBeGreaterThan(0);
      expect(product.stock).toBeGreaterThanOrEqual(0);
    }
  });
});
