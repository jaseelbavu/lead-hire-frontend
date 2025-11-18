export async function api<T>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}${url}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  const json = await response.json();

  // Handle API-level success/failure
  if (!response.ok ) {
    throw new Error(json.Message || "API error");
  }

  // Return Data if present, else full response
  return (json.Data ?? json) as T;
}
