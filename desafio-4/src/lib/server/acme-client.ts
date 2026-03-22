import "server-only";
import { getAccessToken } from "./token-manager";

async function request<T>(
  path: string,
  init?: RequestInit,
  retry = true
): Promise<T> {
  const url = `${process.env.SHIPAY_API_BASE_URL}${path}`;
  const token = await getAccessToken();

  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (response.status === 401 && retry) {
    const refreshed = await getAccessToken(true);

    const retryResponse = await fetch(url, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${refreshed}`,
        ...(init?.headers ?? {}),
      },
      cache: "no-store",
    });

    if (!retryResponse.ok) {
      throw new Error(`API error: ${retryResponse.status}`);
    }

    return retryResponse.json() as Promise<T>;
  }

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  
  return response.json() as Promise<T>;
}

export const acmeClient = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "POST", body: JSON.stringify(body) }),
};
