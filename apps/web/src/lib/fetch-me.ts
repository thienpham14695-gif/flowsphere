import { cache } from "react";
import { MeResponseSchema, MeResponseDto } from "@acme/shared";
import { serverApiFetch } from "lib/server-api";

export const fetchMe = cache(async (): Promise<MeResponseDto | null> => {
  const result = await serverApiFetch<MeResponseDto>("/auth/me");

  if (!result.ok) {
    if (result.status === 401 || result.status === 403) return null;
    return null;
  }
  const me = MeResponseSchema.parse(result.data);

  return me;
});
