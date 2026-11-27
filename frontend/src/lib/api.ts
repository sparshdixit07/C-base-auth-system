/** Base URL of the Express API. Only used on the server. */
export const API_URL = (process.env.EXPRESS_API_URL ?? "http://localhost:5000").replace(/\/+$/, "");

/** Thrown when the Express API cannot be reached at all (network error / timeout). */
export class ApiUnavailableError extends Error {}

export interface ApiResult {
  status: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
}

export async function apiPost(path: string, body: unknown): Promise<ApiResult> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
  } catch {
    throw new ApiUnavailableError();
  }
  const data = await res.json().catch(() => null);
  return { status: res.status, data };
}
