import { auth } from "@clerk/nextjs/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;

type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; error?: string };

export async function serverApiFetch<T>(
  path: string,
  init: RequestInit = {}
): Promise<ApiResult<T>> {
  const { userId, getToken } = await auth();
  if (!userId) {
    return { ok: false, status: 401, error: "Unauthenticated" };
  }

  const token = await getToken();

  const headers = new Headers(init.headers);
  headers.set("Authorization", token ? `Bearer ${token}` : "");
  if (init.body && !headers.has("content-type")) {
    headers.set("Content-Type", "application/json");
  }

  try {
    const res = await fetch(`${API_URL}${path}`, {
      ...init,
      headers,
      cache: init.cache ?? "no-store",
    });

    if (!res.ok) {
      return { ok: false, status: res.status };
    }

    const json = (await res.json()) as T;
    return { ok: true, data: json };
  } catch (err) {
    console.error("[serverApiFetch] fetch failed:", err);
    return { ok: false, status: 500, error: "Network error" };
  }
}
