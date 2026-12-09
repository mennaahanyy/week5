export function handleApiError(response: Response, action: string): never {
  throw new Error(
    `Failed to ${action}. Status: ${response.status} ${response.statusText}`
  );
} 