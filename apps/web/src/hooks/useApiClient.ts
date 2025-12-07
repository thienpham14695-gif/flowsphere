// hooks/useApiClient.ts
"use client";

import { useAuth } from "@clerk/nextjs";
import { useCallback } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;

export function useApiClient() {
  const { getToken } = useAuth();

  const apiFetch = useCallback(
    async (path: string, init: RequestInit = {}) => {
      const token = await getToken();

      const res = await fetch(`${API_URL}${path}`, {
        ...init,
        headers: {
          ...(init.headers || {}),
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      if (!res.ok) {
        // tuỳ bạn: throw, log, map error codes, v.v.
        throw new Error(`API error: ${res.status}`);
      }

      return res;
    },
    [getToken]
  );

  return { apiFetch };
}
