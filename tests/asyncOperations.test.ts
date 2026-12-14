import { describe, it, expect , vi } from "vitest";
import { getProductById } from "../src/api/productClient.js";
import {
  fetchThreeSequential,
  fetchThreeParallel,
} from "../src/async/fetchproducts.js";

describe("Async Operations", () => {
  it("should fetch products sequentially", async () => {
    const products = await fetchThreeSequential([1, 2, 3]);

    expect(products).toHaveLength(3);
    expect(products[0].id).toBe(1);
    expect(products[1].id).toBe(2);
    expect(products[2].id).toBe(3);
  });

  it("should stop sequential requests when one request fails", async () => {
  const fetchSpy = vi.spyOn(globalThis, "fetch");

  try {
    await expect(
      fetchThreeSequential([1, 999999, 3])
    ).rejects.toThrow("Status: 404");

    // Only the first and second requests should be sent
    expect(fetchSpy).toHaveBeenCalledTimes(2);

    expect(String(fetchSpy.mock.calls[0]?.[0])).toContain("/products/1");
    expect(String(fetchSpy.mock.calls[1]?.[0])).toContain("/products/999999");
  } finally {
    fetchSpy.mockRestore();
  }
});

  it("should fetch products in parallel", async () => {
  const products = await fetchThreeParallel([1, 2, 3]);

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
    ).rejects.toThrow("Status: 404");
  });
});