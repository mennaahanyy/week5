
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
    const response = await getAllProducts();

    expect(response.products.length).toBeGreaterThan(0);
    expect(response.total).toBeGreaterThan(0);
  });

  // API-002: Get an existing product
  it("API-002: should retrieve an existing product by ID with correct properties", async () => {
  const product = await getProductById(1);

  expect(product.id).toBe(1);

  expect(product.title).toEqual(expect.any(String));
  expect(product.title.length).toBeGreaterThan(0);

  expect(product.price).toEqual(expect.any(Number));
  expect(product.price).toBeGreaterThan(0);

  expect(product.description).toEqual(expect.any(String));
  expect(product.category).toEqual(expect.any(String));

  expect(product.stock).toEqual(expect.any(Number));
  expect(product.stock).toBeGreaterThanOrEqual(0);

  expect(product.rating).toEqual(expect.any(Number));
  expect(product.rating).toBeGreaterThanOrEqual(0);
});

  // API-003: Get a non-existing product
  it("API-003: should return a 404 error for a non-existing product", async () => {
  await expect(getProductById(999999)).rejects.toThrow("Status: 404");
});

  // API-004: Search using an existing keyword
  it("API-004: should find products matching an existing keyword", async () => {
  const response = await searchProducts("phone");

  expect(response.products.length).toBeGreaterThan(0);

  for (const product of response.products) {
    const matchesSearch =
      product.title.toLowerCase().includes("phone") ||
      product.description.toLowerCase().includes("phone") ||
      product.category.toLowerCase().includes("phone");

    expect(matchesSearch).toBe(true);
  }
});
  // API-005: Search using an unlikely keyword
  it("API-005: should return an empty array for an unlikely keyword", async () => {
    const response = await searchProducts("xyznonexistent123");

    expect(response.products).toHaveLength(0);
  });

  // API-006: Limit the number of products
  it("API-006: should return the requested number of products", async () => {
    const response = await getProductsWithPagination(10, 0);

    expect(response.products).toHaveLength(10);
    expect(response.limit).toBe(10);
  });

  // API-007: Skip products using pagination
  it("API-007: should return consistent pagination metadata and data", async () => {
  const firstPage = await getProductsWithPagination(10, 0);
  const secondPage = await getProductsWithPagination(10, 10);

  // Check pagination metadata
  expect(firstPage.skip).toBe(0);
  expect(secondPage.skip).toBe(10);

  expect(firstPage.limit).toBe(10);
  expect(secondPage.limit).toBe(10);

  expect(firstPage.total).toBe(secondPage.total);

  // Check returned data
  expect(firstPage.products).toHaveLength(10);
  expect(secondPage.products).toHaveLength(10);

  // Check that the two pages have no duplicate product IDs
  const firstPageIds = firstPage.products.map((product) => product.id);
  const secondPageIds = secondPage.products.map((product) => product.id);

  const overlappingIds = firstPageIds.filter((id) =>
    secondPageIds.includes(id)
  );

  expect(overlappingIds).toHaveLength(0);
});

  // API-008: Validate product data
  it("API-008: should return products with valid data", async () => {
    const response = await getAllProducts();

    for (const product of response.products) {
      expect(product.id).toBeGreaterThan(0);
      expect(product.title).toBeTruthy();
      expect(product.price).toBeGreaterThan(0);
      expect(product.stock).toBeGreaterThanOrEqual(0);
    }
  });
});
