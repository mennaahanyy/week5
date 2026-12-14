# Week 5 – TypeScript API Testing

## 1. Project Overview

This project uses TypeScript and Vitest to test the DummyJSON Products API.

It covers real API integration testing, mocked unit testing, asynchronous operations, pagination, product search, and error handling.

## 2. Technologies

- TypeScript
- Vitest
- Node.js
- Fetch API
- tsx

## 3. Project Structure

```text
week5/
├── src/
│   ├── api/
│   │   └── productClient.ts
│   ├── models/
│   │   └── product.ts
│   ├── utils/
│   │   └── apiErrors.ts
│   ├── config.ts
│   └── demo.ts
├── tests/
│   ├── product.api.test.ts
│   ├── productClient.unit.test.ts
│   └── asyncOperations.test.ts
├── package.json
├── tsconfig.json
├── vitest.config.ts
└── README.md
```

## 4. Installation

Install the project dependencies:

```bash
npm install
```

## 5. Available Commands

Run tests in watch mode:

```bash
npm test
```

Run all tests once:

```bash
npm run test:run
```

Check TypeScript errors:

```bash
npm run typecheck
```

Run the demo:

```bash
npm run demo
```

### Running Specific Test Files

Run real API integration tests:

```bash
npx vitest run tests/product.api.test.ts
```

Run mocked unit tests:

```bash
npx vitest run tests/productClient.unit.test.ts
```

Run asynchronous operation tests:

```bash
npx vitest run tests/asyncOperations.test.ts
```

## 6. API Under Test

**Base URL:** https://dummyjson.com

The project uses the DummyJSON Products API to retrieve products, search by keyword, retrieve individual products, and test pagination.

## 7. API Integration Test Scenarios

All eight real API integration scenarios are located in:

`tests/product.api.test.ts`

| Test ID | Scenario | Expected Result |
|---|---|---|
| API-001 | Retrieve all products | Returns a non-empty products list. |
| API-002 | Retrieve an existing product by ID | Returns the requested product with the correct ID and title. |
| API-003 | Retrieve a non-existing product | Rejects with a controlled error. |
| API-004 | Search using an existing keyword | Returns matching products. |
| API-005 | Search using an unlikely keyword | Returns an empty array. |
| API-006 | Limit the number of products | Returns the requested number of products. |
| API-007 | Skip products using pagination | Returns the next group of products. |
| API-008 | Validate product data | Checks that IDs, titles, prices, and stock values are valid. |

These tests send real HTTP requests to the DummyJSON API.

## ## 8. Part D – Asynchronous Operations

The asynchronous operations are implemented in:

- `src/async/fetchProducts.ts` – contains the reusable sequential and parallel functions.
- `tests/asyncOperations.test.ts` – tests both execution approaches and their error handling.

### Sequential Requests

Sequential execution means each request waits for the previous request to finish before starting the next one.

The project implements this using `fetchThreeSequential(ids)`:

```typescript
export async function fetchThreeSequential(ids: number[]): Promise<Product[]> {
  const products: Product[] = [];

  for (const id of ids) {
    const product = await getProductById(id);
    products.push(product);
  }

  return products;
}
```

Each request runs one after another. If a request fails, the function stops immediately, and the remaining requests are not sent.

### Parallel Requests Using Promise.all()

The project implements parallel execution using `fetchThreeParallel(ids)`:

```typescript
export async function fetchThreeParallel(ids: number[]): Promise<Product[]> {
  const products = await Promise.all(
    ids.map((id) => getProductById(id))
  );

  return products;
}
```

`Promise.all()` starts all independent requests without waiting for the previous request to finish. It waits for all promises to resolve before returning the results.

### Sequential vs. Parallel Execution

The main difference is the total execution time:

- **Sequential:** Requests run one after another, so the total time is approximately the sum of all request times.
- **Parallel:** Requests run concurrently, so the total time is approximately the time taken by the slowest request.

In the observed test runs, sequential execution took approximately 1.6 seconds, while parallel execution took approximately 0.6 seconds. Actual durations may vary depending on network conditions and API response times.

### What Happens If One Promise Rejects?

When one promise passed to `Promise.all()` rejects:

- `Promise.all()` rejects with the first rejection error it observes.
- It does not return any of the successful results, even if other requests succeed.
- It does not cancel the other requests. They continue running, but their results are not returned through the rejected `Promise.all()`.

For example, if requests for products 1, 999999, and 3 are started together, and product 999999 returns a 404 error, `Promise.all()` rejects with that error. The successful results from products 1 and 3 are not returned.

### Promise.allSettled() as an Alternative

`Promise.allSettled()` can be used when we want to receive the outcome of every promise, whether it succeeds or fails.

Unlike `Promise.all()`, it waits for all promises to settle and returns each result with its status (`fulfilled` or `rejected`).

This is useful when we need to process successful and failed requests separately.

## 9.## Part E – Mocked Unit Tests

Mocked unit tests are implemented in:

`tests/productClient.unit.test.ts`

The tests use Vitest's `vi.stubGlobal()` to replace the global `fetch` function with controlled responses.

The project covers:

- **HTTP 500 error:** Simulates a server error and verifies that the API client returns an error containing the HTTP status.
- **Network failure:** Simulates a failed network request and verifies that the client adds meaningful context, including the requested URL and original error.

### Real API Integration Tests vs. Mocked Unit Tests

**Real API Integration Tests**

Implemented in `tests/product.api.test.ts`.

- Send real HTTP requests to the DummyJSON API.
- Check the actual API contract, response data, and search and pagination behavior.
- Depend on network availability and the external service being accessible.
- Are generally slower because they communicate with a real API.

**Mocked Unit Tests**

Implemented in `tests/productClient.unit.test.ts`.

- Replace the global `fetch` function using `vi.stubGlobal()`.
- Do not send requests to the real API.
- Are fast and repeatable because responses are controlled.
- Can simulate specific failures, such as HTTP 500 responses and network errors, without depending on the real service.

The main difference is that integration tests verify communication with a real external API, while mocked unit tests verify the API client's behavior under controlled conditions.

### Running Each Test Group Separately

Run the real API integration tests:

```bash
npm.cmd run test:run -- tests/product.api.test.ts
```

Run the mocked unit tests:

```bash
npm.cmd run test:run -- tests/productClient.unit.test.ts
```

Run the asynchronous operations tests:

```bash
npm.cmd run test:run -- tests/asyncOperations.test.ts
```

Run all tests:

```bash
npm.cmd run test:run
```
## 10. Main Source Files

| File | Responsibility |
|---|---|
| `src/api/productClient.ts` | Contains reusable functions for API requests. |
| `src/models/product.ts` | Defines TypeScript product and response types. |
| `src/utils/apiErrors.ts` | Handles API-related errors. |
| `src/config.ts` | Stores the API configuration and base URL. |
| `src/demo.ts` | Demonstrates API client functionality. |

## 11. Project Outcome

This project demonstrates how to:

- Build a reusable API client using TypeScript and Fetch API.
- Work with asynchronous operations using `async/await`.
- Execute multiple requests using `Promise.all()`.
- Write real API integration tests using Vitest.
- Write mocked unit tests for controlled error scenarios.
- Validate API responses and product data.
- Handle HTTP and network errors.
