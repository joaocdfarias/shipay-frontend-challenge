import "server-only";

interface AuthResponse {
  access_token: string;
  access_token_expires_in: number;
}

interface TokenCache {
  token: string;
  expiresAt: number;
}

let cache: TokenCache | null = null;
let inFlight: Promise<string> | null = null;

async function fetchNewToken(): Promise<string> {
  const response = await fetch(process.env.SHIPAY_AUTH_URL!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      access_key: process.env.SHIPAY_ACCESS_KEY,
      secret_key: process.env.SHIPAY_SECRET_KEY,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Auth failed: ${response.status}`);
  }

  const data = await response.json() as AuthResponse;
  const safetyWindowMs = 60_000;

  cache = {
    token: data.access_token,
    expiresAt: Date.now() + data.access_token_expires_in * 1000 - safetyWindowMs,
  }

  return cache.token;
}

export async function getAccessToken(forceRefresh = false): Promise<string> {
  if (!forceRefresh && cache && Date.now() < cache.expiresAt) {
    return cache.token;
  }

  if (!inFlight) {
    inFlight = fetchNewToken().finally(() => {
      inFlight = null;
    });
  }

  return inFlight;
}