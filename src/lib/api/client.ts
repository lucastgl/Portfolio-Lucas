export class ApiError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(`${process.env.API_URL}${endpoint}`, options);
  if (!res.ok) {
    throw new ApiError(
      res.status,
      `API error ${res.status}: ${res.statusText}`
    );
  }
  return res.json() as Promise<T>;
}
