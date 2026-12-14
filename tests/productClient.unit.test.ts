import { describe, it, expect, vi, afterEach } from "vitest";
import { getAllProducts } from "../src/api/productClient.js";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Product Client Unit Tests", () => {
  it("should handle a server error (500)", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(null, {
          status: 500,
          statusText: "Internal Server Error",
        })
      )
    );

    await expect(getAllProducts()).rejects.toThrow(
      "Failed to fetch products. Status: 500"
    );
  });
  
  it("should handle a network failure with meaningful information", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockRejectedValue(new TypeError("Failed to fetch"))
  );

  await expect(getAllProducts()).rejects.toThrow(
    "Network error while requesting https://dummyjson.com/products: Failed to fetch"
  );
});

});