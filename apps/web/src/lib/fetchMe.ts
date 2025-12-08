import { MeResponseSchema, MeResponseDto } from "@acme/shared";
import { serverApiFetch } from "@/lib/serverApi";

export async function fetchMe(): Promise<MeResponseDto | null> {
  const result = await serverApiFetch<MeResponseDto>("/auth/me");

  if (!result.ok) {
    if (result.status === 401 || result.status === 403) return null;
    console.error("[fetchMe] API error:", result.status, result.error);
    return null;
  }
  const me = MeResponseSchema.parse(result.data);

  return me;
}
