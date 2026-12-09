import { describe, it, expect } from "vitest";
import { getProductById } from "../src/api/productClient.js";

describe("Async Operations", () => {
  it("should fetch products sequentially", async () => {
    const product1 = await getProductById(1);
    const product2 = await getProductById(2);
    const product3 = await getProductById(3);

    expect(product1.id).toBe(1);
    expect(product2.id).toBe(2);
    expect(product3.id).toBe(3);
  });

  it("should fetch products in parallel", async () => {
    const products = await Promise.all([
      getProductById(1),
      getProductById(2),
      getProductById(3),
    ]);

    expect(products).toHaveLength(3);
    expect(products[0].id).toBe(1);
    expect(products[1].id).toBe(2);
    expect(products[2].id).toBe(3);
  });
  it("should reject Promise.all when one request fails", async () => {
  await expect(
    Promise.all([
      getProductById(1),
      getProductById(999999),
      getProductById(3),
    ])
  ).rejects.toThrow("Failed to fetch product");
});
});

