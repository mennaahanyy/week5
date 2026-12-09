import { getProductById } from "./api/productClient.js";

try {
  const product = await getProductById(999999);

  console.log(product);
} catch (error) {
  console.error("Error:", error);
}