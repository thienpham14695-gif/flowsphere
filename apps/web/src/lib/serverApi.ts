// apps/web/lib/serverApi.ts
import { auth } from "@clerk/nextjs/server";
import type { ApiResponse, ApiErrorResponse } from "@acme/shared";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;

export async function serverApiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<ApiResponse<T>> {
  const { userId, getToken } = await auth();

  if (!userId) {
    const now = new Date().toISOString();
    const errorBody: ApiErrorResponse = {
      ok: false,
      status: 401,
      path,
      timestamp: now,
      error: {
        code: "UNAUTHENTICATED",
        message: "User is not authenticated",
      },
    };
    return errorBody;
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

    const json = (await res.json()) as ApiResponse<T>;

    if (
      json &&
      typeof json === "object" &&
      "ok" in json &&
      "status" in json &&
      "timestamp" in json &&
      "path" in json
    ) {
      return json;
    }

    const now = new Date().toISOString();
    if (res.ok) {
      return {
        ok: true,
        status: res.status,
        path,
        timestamp: now,
        data: json as T,
      };
    }

    return {
      ok: false,
      status: res.status,
      path,
      timestamp: now,
      error: {
        code: "UNKNOWN_ERROR",
        message: "Unexpected API response",
        details: json,
      },
    };
  } catch (e) {
    const now = new Date().toISOString();
    return {
      ok: false,
      status: 500,
      path,
      timestamp: now,
      error: {
        code: "NETWORK_ERROR",
        message: "Failed to reach API server",
        details: (e as Error).message,
      },
    };
  }
}
